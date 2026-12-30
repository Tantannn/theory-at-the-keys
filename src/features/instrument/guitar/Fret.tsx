import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { nameOfPitch, prettyName } from '@/core/theory/pitch'
import { Button } from '@/ui'
import type { KeyMark } from '../marks/keyMarks'
import { MarkDot } from '../marks/MarkDot'
import { pressHandlers } from '../playing/pressHandlers'
import { OPEN_STRINGS, writtenMidi, type FretPosition } from './fretboard'

/** Wound strings are thicker. */
const STRING_HEIGHTS = ['h-[3px]', 'h-[3px]', 'h-[2px]', 'h-[2px]', 'h-px', 'h-px']

const fretLabel = ({ string, fret }: FretPosition, note: string): Text => {
  const number = OPEN_STRINGS.length - string
  return { en: `String ${number}, fret ${fret}: ${note}`, vi: `Dây ${number}, phím ${fret}: ${note}` }
}

interface FretProps {
  readonly at: FretPosition
  readonly mark: KeyMark | undefined
  readonly isPressed: boolean
}

export const Fret = ({ at, mark, isPressed }: FretProps) => {
  const t = useTranslate()

  const midi = writtenMidi(at)
  const note = prettyName(nameOfPitch(midi))
  const isOpen = at.fret === 0
  const surface = isOpen ? 'border-r-4 border-string' : 'border-r-2 border-fret'

  return (
    <Button
      variant="bare"
      tabIndex={-1}
      aria-label={t(fretLabel(at, note))}
      className={`relative grid h-[clamp(20px,3.2vh,28px)] touch-pan-x place-items-center ${surface} ${isPressed ? 'bg-felt/25' : 'hover:bg-raised-more/60'}`}
      {...pressHandlers(midi, at)}
    >
      <span className={`absolute inset-x-0 top-1/2 -translate-y-1/2 bg-string/70 ${STRING_HEIGHTS[at.string] ?? ''}`} />
      <span className="relative">
        {mark && <MarkDot mark={mark} />}
        {!mark && isOpen && <span className="bg-neck px-1.5 font-mono text-[13px] font-bold text-muted">{note}</span>}
      </span>
    </Button>
  )
}
