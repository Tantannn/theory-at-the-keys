import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { useStore } from '@/core/state/store'
import { Button } from '@/ui'
import { dockSettingsStore } from '../dockSettings'
import { releaseAllKeys } from '../playing/engine'

const TEXT = {
  hide: { en: 'Hide', vi: 'Ẩn đàn' },
  show: { en: 'Show instrument', vi: 'Hiện đàn' },
} as const satisfies Record<string, Text>

const toggleHidden = () => {
  releaseAllKeys() // a finger still on a key would never send its release
  dockSettingsStore.update((settings) => ({ ...settings, isHidden: !settings.isHidden }))
}

interface HideToggleProps {
  readonly className?: string
}

/** Phones only: folds the piano or guitar away to leave room for the lesson. */
export const HideToggle = ({ className = '' }: HideToggleProps) => {
  const t = useTranslate()
  const { isHidden } = useStore(dockSettingsStore)

  return (
    <Button
      variant="bare"
      className={`rounded-lg border border-line bg-raised px-2.5 py-1 text-[13px] whitespace-nowrap text-ink roomy:hidden ${className}`}
      aria-expanded={!isHidden}
      onClick={toggleHidden}
    >
      {t(isHidden ? TEXT.show : TEXT.hide)} <span aria-hidden>{isHidden ? '▴' : '▾'}</span>
    </Button>
  )
}
