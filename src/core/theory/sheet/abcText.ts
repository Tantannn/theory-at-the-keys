import { makeNote, type Note, type NoteName } from '../pitch'
import { beamAt, EIGHTHS_PER_BEAT, eighthsPerBeatOf, timeSignature, type Meter } from '../rhythm'
import type { SheetNote } from './scoreText'

export interface AbcItem {
  readonly at: number
  readonly eighths: number
  readonly isRest: boolean
  /** Pitch in ABC, such as `c'`. Ignored for rests. */
  readonly pitch: string
  /** Text and signs in front of the note, already in ABC. */
  readonly before?: string
  /** Ties and slur ends. */
  readonly after?: string
  /** Length as written, when it differs: triplets look like plain eighths. */
  readonly writtenEighths?: number
}

interface AbcOptions extends Meter {
  /** The rest of the K: line: key, clef, staff lines. */
  readonly key: string
  readonly barsPerLine: number
}

const OCTAVE_OF_MIDDLE_C = 4

export const abcPitch = ({ position, letter }: Note) => {
  const octave = Math.floor(position / 7)
  return octave > OCTAVE_OF_MIDDLE_C
    ? letter.toLowerCase() + "'".repeat(octave - OCTAVE_OF_MIDDLE_C - 1)
    : letter + ','.repeat(OCTAVE_OF_MIDDLE_C - octave)
}

const canBeam = ({ eighths, isRest }: AbcItem) => eighths < EIGHTHS_PER_BEAT && !isRest

/** Notes shorter than a quarter are joined with a beam when they share a beat. Both are in the same bar. */
const isBeamedToNext = (item: AbcItem, next: AbcItem | undefined, beamOf: (item: AbcItem) => number) =>
  next !== undefined && canBeam(item) && canBeam(next) && beamOf(item) === beamOf(next)

/** ABC has no decimals: 1.5 is written 3/2. */
const abcLength = (eighths: number) => (Number.isInteger(eighths) ? String(eighths) : `${eighths * 2}/2`)

const writeBars = (items: readonly AbcItem[], meter: Meter) => {
  const barEighths = meter.beatsPerBar * eighthsPerBeatOf(meter)
  const beamOf = ({ at }: AbcItem) => beamAt(meter, at % barEighths)
  const barOf = ({ at }: AbcItem) => Math.floor(at / barEighths)
  const barCount = Math.max(0, ...items.map((item) => barOf(item) + 1))
  return Array.from({ length: barCount }, (_, i) =>
    items
      .filter((item) => barOf(item) === i)
      .map((item, n, all) => {
        // In ABC, notes written without a space between them share a beam.
        const gap = isBeamedToNext(item, all[n + 1], beamOf) ? '' : ' '
        const length = abcLength(item.writtenEighths ?? item.eighths)
        return `${item.before ?? ''}${item.isRest ? 'z' : item.pitch}${length}${item.after ?? ''}${gap}`
      })
      .join(''),
  )
}

/** ABC notation, the text format abcjs draws. */
export const writeAbc = (items: readonly AbcItem[], { key, barsPerLine, ...meter }: AbcOptions) => {
  const bars = writeBars(items, meter)
  const lines = Array.from({ length: Math.ceil(bars.length / barsPerLine) }, (_, i) =>
    bars.slice(i * barsPerLine, (i + 1) * barsPerLine).join('| '),
  )
  return `X:1\nM:${timeSignature(meter)}\nL:1/8\nK:${key}\n${lines.join('|\n')}|]`
}

const signsBefore = (note: SheetNote) =>
  [
    note.isTriplet && note.at % EIGHTHS_PER_BEAT === 0 && '(3',
    note.opensSlur && '(',
    note.isStaccato && '.',
    note.isAccented && '!>!',
    note.isDynamicNew && note.dynamic !== null && `!${note.dynamic}!`,
    note.finger !== null && `!${note.finger}!`,
  ]
    .filter(Boolean)
    .join('')

const toAbcItem = (note: SheetNote): AbcItem => {
  const written = note.isOctaveUp ? note.chord.map(({ name, midi }) => makeNote(name, midi - 12)) : note.chord
  const pitches = written.map(abcPitch).join('')
  return {
    at: note.at,
    eighths: note.eighths,
    isRest: note.chord.length === 0,
    pitch: written.length > 1 ? `[${pitches}]` : pitches,
    before: signsBefore(note),
    after: (note.isTied ? '-' : '') + (note.closesSlur ? ')' : ''),
    ...(note.isTriplet && { writtenEighths: 1 }),
  }
}

export interface Hands {
  readonly right: readonly SheetNote[]
  /** Empty = only one staff. */
  readonly left: readonly SheetNote[]
}

interface HandsOptions {
  readonly beatsPerBar: number
  /** Major key: the signature supplies every sharp and flat. */
  readonly key: NoteName
  readonly barsPerLine: number
}

const chunk = <T,>(items: readonly T[], size: number) =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size))

/** A treble staff, joined to a bass staff when there is a left hand. */
export const writeHands = ({ right, left }: Hands, { beatsPerBar, key, barsPerLine }: HandsOptions) => {
  const linesOf = (notes: readonly SheetNote[]) => {
    const lines = chunk(writeBars(notes.map(toAbcItem), { beatsPerBar }), barsPerLine)
    return lines.map((bars, i) => bars.join('| ') + (i === lines.length - 1 ? '|]' : '|'))
  }
  const leftLines = linesOf(left)
  const music =
    left.length === 0
      ? [`K:${key}`, ...linesOf(right)]
      : [
          '%%score {R L}',
          'V:R clef=treble',
          'V:L clef=bass',
          `K:${key}`,
          ...linesOf(right).flatMap((line, i) => [`[V:R] ${line}`, `[V:L] ${leftLines[i] ?? ''}`]),
        ]
  return ['X:1', '%%staffsep 90', `M:${beatsPerBar}/4`, 'L:1/8', ...music].join('\n')
}
