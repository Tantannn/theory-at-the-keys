import { pickRandom } from '@/core/listUtils'
import type { TaskStep } from '@/features/step'

interface RhythmCell {
  readonly text: string
  readonly beats: number
}

const BEATS_PER_BAR = [4, 4, 3] as const
const BARS = 2
const DRILL_BPM = 76
/** Repeats make a cell more likely. */
const CELLS: readonly RhythmCell[] = [
  { text: '2', beats: 1 },
  { text: '2', beats: 1 },
  { text: '1 1', beats: 1 },
  { text: '1 1', beats: 1 },
  { text: 'r2', beats: 1 },
  { text: '4', beats: 2 },
  { text: '3 1', beats: 2 },
]

const fillBar = (beatsLeft: number, canRest: boolean): string[] => {
  if (beatsLeft === 0) return []
  const cell = pickRandom(CELLS.filter(({ text, beats }) => beats <= beatsLeft && (canRest || !text.startsWith('r'))))
  return [cell.text, ...fillBar(beatsLeft - cell.beats, true)]
}

export const tapRhythm = (): TaskStep => {
  const beatsPerBar = pickRandom(BEATS_PER_BAR)
  // Each bar opens with a note: a rest on beat 1 is hard to feel for a beginner.
  const bars = Array.from({ length: BARS }, () => fillBar(beatsPerBar, false).join(' '))
  return {
    id: 'tap-rhythm',
    kind: 'tap',
    title: { en: 'Tap this rhythm', vi: 'Gõ tiết tấu này' },
    text: {
      en: `${beatsPerBar} clicks to get ready, then tap at the start of each note.`,
      vi: `Nghe ${beatsPerBar} tiếng gõ đếm trước, rồi gõ mỗi khi có nốt bắt đầu.`,
    },
    rhythm: bars.join(' | '),
    beatsPerBar,
    bpm: DRILL_BPM,
    explain: { en: 'Steady all the way through.', vi: 'Bạn gõ đều từ đầu đến cuối.' },
  }
}
