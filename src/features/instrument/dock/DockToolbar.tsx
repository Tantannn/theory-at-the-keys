import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { useStore } from '@/core/state/store'
import { Button } from '@/ui'
import { dockSettingsStore, type DockSettings } from '../dockSettings'
import { HideToggle } from './HideToggle'
import { useInstrument } from '../instrumentStore'
import { setSustain } from '../playing/engine'
import { useHeldName } from '../useHeldName'

const TEXT = {
  ready: { en: 'Ready', vi: 'Sẵn sàng' },
  home: { en: 'Home note', vi: 'Nốt chủ' },
  tone: { en: 'Scale or chord note', vi: 'Nốt trong gam / hợp âm' },
  shortcuts: { en: 'Letter keys (A–;)', vi: 'Phím tắt (A–;)' },
  noteNames: { en: 'Note names', vi: 'Tên nốt' },
  sustain: { en: 'Sustain', vi: 'Ngân dài' },
} as const satisfies Record<string, Text>

const TOGGLE = 'whitespace-nowrap rounded-lg border border-line bg-raised px-2.5 py-1 text-[13px] text-muted transition aria-pressed:text-ink'

/** Hidden on short screens, where the keys need the room. */
export const DockToolbar = () => {
  const t = useTranslate()
  const heldName = useHeldName()
  const instrument = useInstrument()
  const settings = useStore(dockSettingsStore)

  const toggle = (name: keyof DockSettings) => dockSettingsStore.update((current) => ({ ...current, [name]: !current[name] }))

  return (
    <div className="hidden items-center justify-between gap-2 border-b border-line bg-panel/60 px-3 py-1.5 lg:px-6 [@media(height>=32rem)]:flex">
      <div className="flex min-w-0 items-center gap-4 text-[13px] text-muted">
        <span className="flex min-w-0 items-center gap-2 rounded-lg border border-line bg-bg/90 px-3 py-1 font-mono font-bold text-felt-soft">
          <span className={`size-2 shrink-0 rounded-full ${heldName ? 'animate-pulse bg-felt' : 'bg-muted/50'}`} />
          <span className="min-w-0 truncate sm:min-w-20">{t(heldName ?? TEXT.ready)}</span>
        </span>
        <span className="hidden items-center gap-1.5 lg:flex">
          <span className="size-2.5 rounded-full bg-felt" />
          {t(TEXT.home)}
        </span>
        <span className="hidden items-center gap-1.5 lg:flex">
          <span className="size-2.5 rounded-full bg-tone" />
          {t(TEXT.tone)}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <div className={`items-center gap-1.5 ${settings.isHidden ? 'hidden roomy:flex' : 'flex'}`}>
          {instrument === 'piano' && (
            <>
              <Button
                variant="bare"
                className={`${TOGGLE} max-sm:hidden pointer-coarse:hidden`}
                aria-pressed={settings.shortcuts}
                onClick={() => toggle('shortcuts')}
              >
                {t(TEXT.shortcuts)}
              </Button>
              <Button variant="bare" className={TOGGLE} aria-pressed={settings.noteNames} onClick={() => toggle('noteNames')}>
                {t(TEXT.noteNames)}
              </Button>
            </>
          )}
          <Button
            variant="bare"
            className={`${TOGGLE} aria-pressed:border-felt/40 aria-pressed:bg-felt/20 aria-pressed:text-felt-soft`}
            aria-pressed={settings.sustain}
            onClick={() => setSustain(!settings.sustain)}
          >
            {t(TEXT.sustain)}
          </Button>
        </div>
        <HideToggle />
      </div>
    </div>
  )
}
