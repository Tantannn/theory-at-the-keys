import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { writeAbc } from '@/core/theory/sheet/abcText'
import { eighthsPerBeatOf, type Meter, type RhythmNote } from '@/core/theory/rhythm'
import { useMediaQuery } from '@/core/useMediaQuery'
import { beatLengthMs } from '@/features/instrument'
import { SheetMusic, type SheetMark, type SheetPresses, type SheetTimeline } from '@/features/notation'

const LABEL: Text = { en: 'Rhythm', vi: 'Tiết tấu' }
const ONE_LINE_STAFF = 'C clef=perc stafflines=1'
const ON_THE_LINE = 'B'

/** A run of the rhythm that is going on now. */
export interface RhythmRun {
  readonly startMs: number
  readonly bpm: number
}

const timelineFor = (notes: readonly RhythmNote[], meter: Meter, bpm: number): SheetTimeline => {
  const beatMs = beatLengthMs(bpm)
  const eighthMs = beatMs / eighthsPerBeatOf(meter)
  return {
    timesMs: notes.map(({ at }) => at * eighthMs),
    endMs: notes.reduce((sum, { eighths }) => sum + eighths, 0) * eighthMs,
    leadMs: beatMs,
  }
}

export interface RhythmReview {
  readonly bpm: number
  readonly presses: SheetPresses['presses']
}

interface RhythmSheetProps {
  readonly notes: readonly RhythmNote[]
  readonly meter: Meter
  readonly marks: ReadonlyMap<number, SheetMark>
  readonly captions?: ReadonlyMap<number, string>
  /** Shows the moving bar. */
  readonly run?: RhythmRun | null
  /** Shows where the player pressed, at the speed they played. */
  readonly review?: RhythmReview | null
}

export const RhythmSheet = ({ notes, meter, marks, captions, run = null, review = null }: RhythmSheetProps) => {
  const t = useTranslate()
  const isNarrow = useMediaQuery('(width < 40rem)')

  const abc = writeAbc(
    notes.map((note) => ({ ...note, pitch: ON_THE_LINE })),
    { ...meter, key: ONE_LINE_STAFF, barsPerLine: 2 },
  )

  return (
    <SheetMusic
      abc={abc}
      label={t(LABEL)}
      staffWidth={isNarrow ? 440 : 560}
      captions={captions}
      playhead={run && { ...timelineFor(notes, meter, run.bpm), startMs: run.startMs }}
      presses={review && { timeline: timelineFor(notes, meter, review.bpm), presses: review.presses }}
      marks={marks}
    />
  )
}
