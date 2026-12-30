import { nameOfPitch, prettyName } from '@/core/theory/pitch'
import type { KeyMark, KeyMarks } from '../marks/keyMarks'
import type { Placements } from '../playing/engine'
import { placeEach, placeTogether, type FretPosition } from './fretboard'

type Taps = ReadonlyMap<number, FretPosition>

export const fretId = ({ string, fret }: FretPosition) => `${string}-${fret}`

const toneMark = (midi: number): KeyMark => ({ label: prettyName(nameOfPitch(midi)), tone: 'tone' })

/** While an example plays, only its fingers show: marks for every chord at once would hide the shape. */
const demoDots = (demo: Placements, marks: KeyMarks) =>
  [...demo].flatMap(([midi, at]): [string, KeyMark][] => (at ? [[fretId(at), marks.get(midi) ?? toneMark(midi)]] : []))

interface FretDotsInput {
  readonly marks: KeyMarks
  readonly isChord: boolean
  readonly demo: Placements
  readonly taps: Taps
}

export const dotsFor = ({ marks, isChord, demo, taps }: FretDotsInput): ReadonlyMap<string, KeyMark> => {
  if (demo.size > 0) return new Map(demoDots(demo, marks))
  const untapped = [...marks.keys()].filter((midi) => !taps.has(midi))
  const placed = new Map((isChord ? placeTogether(untapped) : placeEach(untapped)).map(({ midi, at }) => [midi, at]))
  return new Map(
    [...marks].flatMap(([midi, mark]): [string, KeyMark][] => {
      const at = taps.get(midi) ?? placed.get(midi)
      return at ? [[fretId(at), mark]] : []
    }),
  )
}

export const pressedFrets = (held: ReadonlySet<number>, taps: Taps): ReadonlySet<string> =>
  new Set(placeEach([...held]).map(({ midi, at }) => fretId(taps.get(midi) ?? at)))
