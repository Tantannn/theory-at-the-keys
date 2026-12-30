import type { Hands } from '@/core/theory/sheet/abcText'
import { EIGHTHS_PER_BEAT } from '@/core/theory/rhythm'
import type { PedalSpan, SheetNote } from '@/core/theory/sheet/scoreText'
import type { PedalMark } from '@/features/notation'

/** abcjs draws line by line, and in each line the right hand before the left. */
export const linesOnSheet = ({ right, left }: Hands, beatsPerBar: number, barsPerLine: number): SheetNote[][] => {
  const lineEighths = beatsPerBar * EIGHTHS_PER_BEAT * barsPerLine
  const lineOf = ({ at }: SheetNote) => Math.floor(at / lineEighths)
  const lineCount = Math.max(0, ...right.map((note) => lineOf(note) + 1))
  return Array.from({ length: lineCount }, (_, i) => [...right, ...left].filter((note) => lineOf(note) === i))
}

/** A pedal that is down across a line break is drawn once per line. */
export const pedalMarks = (lines: readonly (readonly SheetNote[])[], pedal: readonly PedalSpan[]): PedalMark[] => {
  let first = 0
  return lines.flatMap((notes) => {
    const line = { first, last: first + notes.length - 1 }
    first += notes.length
    const placeOf = (test: (note: SheetNote) => boolean) => {
      const place = notes.findIndex(test)
      return place === -1 ? null : line.first + place
    }
    return pedal.flatMap((span) => {
      const from = placeOf(({ at }) => at >= span.from && at < span.to)
      if (from === null) return []
      const lift = placeOf(({ at }) => at === span.to)
      return [
        {
          from,
          lift,
          line,
          isChangedAtStart: from !== line.first && pedal.some(({ to }) => to === span.from),
          isChangedAtEnd: lift !== null && pedal.some((next) => next.from === span.to),
        },
      ]
    })
  })
}
