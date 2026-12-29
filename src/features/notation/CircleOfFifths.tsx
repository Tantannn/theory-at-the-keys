import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { prettyName } from '@/core/theory/pitch'
import { CIRCLE_OF_FIFTHS, keyName, type Mode, type MusicKey } from '@/core/theory/scales'
import { Button } from '@/ui'

const CIRCLE_LABEL: Text = { en: 'Circle of fifths', vi: 'Vòng tròn quãng 5' }
const MODES: readonly Mode[] = ['major', 'minor']
/** Distance from the center, in percent of the circle's width. */
const RADIUS: Record<Mode, number> = { major: 42, minor: 26.5 }
const LOOKS: Record<Mode, string> = {
  major: 'h-11 w-[46px] font-display text-[17px] font-bold',
  minor: 'h-9 w-[42px] text-sm not-aria-pressed:text-muted',
}

const placeOnCircle = (index: number, radius: number) => {
  const angle = ((index * 30 - 90) * Math.PI) / 180
  return { left: `${50 + radius * Math.cos(angle)}%`, top: `${50 + radius * Math.sin(angle)}%` }
}

interface CircleOfFifthsProps {
  readonly selected?: MusicKey | undefined
  readonly onPick: (key: MusicKey) => void
}

export const CircleOfFifths = ({ selected, onPick }: CircleOfFifthsProps) => {
  const t = useTranslate()

  return (
    <div
      role="group"
      aria-label={t(CIRCLE_LABEL)}
      className="relative mx-auto aspect-square w-full max-w-[330px] rounded-full border border-line bg-panel"
    >
      {MODES.flatMap((mode) =>
        CIRCLE_OF_FIFTHS.map((spot, i) => {
          const root = spot[mode]
          return (
            <Button
              key={`${root}-${mode}`}
              variant="bare"
              aria-label={t(keyName({ root, mode }))}
              aria-pressed={selected?.root === root && selected.mode === mode}
              className={`absolute -translate-1/2 rounded-full border border-transparent hover:border-ink aria-pressed:bg-felt aria-pressed:text-on-felt ${LOOKS[mode]}`}
              style={placeOnCircle(i, RADIUS[mode])}
              onClick={() => onPick({ root, mode })}
            >
              {prettyName(root)}
              {mode === 'minor' && 'm'}
            </Button>
          )
        }),
      )}
    </div>
  )
}
