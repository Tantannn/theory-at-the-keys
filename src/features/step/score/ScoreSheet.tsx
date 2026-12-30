import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { writeHands } from '@/core/theory/sheet/abcText'
import { useMediaQuery } from '@/core/useMediaQuery'
import { SheetMusic, type SheetMark } from '@/features/notation'
import type { ScoreText } from '../types'
import { isSoundingAt, readHands, readPedal } from './scoreLogic'
import { linesOnSheet, pedalMarks } from './sheetPlaces'

const LABEL: Text = { en: 'Sheet music', vi: 'Bản nhạc' }

interface ScoreSheetProps {
  readonly score: ScoreText
  /** Eighth notes since the start; null = not playing. */
  readonly now?: number | null
}

export const ScoreSheet = ({ score, now = null }: ScoreSheetProps) => {
  const t = useTranslate()
  const isNarrow = useMediaQuery('(width < 40rem)')

  const { beatsPerBar, key = 'C' } = score
  const barsPerLine = isNarrow ? 2 : 4
  const hands = readHands(score)
  const lines = linesOnSheet(hands, beatsPerBar, barsPerLine)
  const notes = lines.flat()
  const marks = new Map<number, SheetMark>(notes.flatMap((note, i) => (now !== null && isSoundingAt(note, now) ? [[i, 'now']] : [])))
  const from = notes.findIndex(({ isOctaveUp }) => isOctaveUp)
  const to = notes.findLastIndex(({ isOctaveUp }) => isOctaveUp)

  return (
    <SheetMusic
      abc={writeHands(hands, { beatsPerBar, key, barsPerLine })}
      label={t(LABEL)}
      staffWidth={isNarrow ? 440 : 600}
      octaveUp={from === -1 ? undefined : { from, to }}
      pedal={pedalMarks(lines, readPedal(score))}
      marks={marks}
    />
  )
}
