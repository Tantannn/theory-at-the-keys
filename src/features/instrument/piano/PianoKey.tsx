import { useTranslate } from '@/core/i18n/locale'
import { Button } from '@/ui'
import type { DockSettings } from '../dockSettings'
import type { KeyMark } from '../marks/keyMarks'
import { MarkDot } from '../marks/MarkDot'
import { pressHandlers } from '../playing/pressHandlers'
import type { PianoKeySpec } from './keyboardLayout'
import './pianoKeys.css'

const WHITE_KEY = 'white-key h-full rounded-b-lg pb-2 text-ivory-ink'
const BLACK_KEY = 'black-key z-10 h-[62%] rounded-b-md pb-2 text-ebony-ink'

interface PianoKeyProps {
  readonly spec: PianoKeySpec
  readonly mark: KeyMark | undefined
  readonly isDown: boolean
  readonly settings: DockSettings
}

export const PianoKey = ({ spec, mark, isDown, settings }: PianoKeyProps) => {
  const t = useTranslate()

  const { midi, isBlack } = spec

  return (
    <Button
      variant="bare"
      tabIndex={-1}
      aria-label={t(spec.name)}
      data-tone={mark?.tone}
      data-down={isDown}
      className={`absolute top-0 flex touch-pan-x flex-col items-center justify-end gap-1 font-mono ${isBlack ? BLACK_KEY : WHITE_KEY}`}
      style={{ left: `${spec.leftPercent}%`, width: `${spec.widthPercent}%` }}
      {...pressHandlers(midi)}
    >
      {mark && <MarkDot mark={mark} />}
      {!mark && !isBlack && settings.noteNames && <span className="text-[13px] leading-none font-semibold">{spec.label}</span>}
      {spec.computerKey && settings.shortcuts && (
        <span className="text-[11px] leading-none opacity-80 pointer-coarse:hidden">{spec.computerKey}</span>
      )}
    </Button>
  )
}
