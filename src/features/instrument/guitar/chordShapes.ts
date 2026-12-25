import type { NamedChord } from '@/core/theory/chords'
import { mod12, pitchClassOf, prettyName } from '@/core/theory/pitch'
import { FRET_COUNT, writtenMidi, type FretPosition } from './fretboard'

type ShapeQuality = 'major' | 'minor' | 'diminished'

interface MovableShape {
  /** Pitch class of the root when the shape starts at the nut. */
  readonly nutRoot: number
  readonly frets: string
}

/** Low E to high E; x = not played. These sound better than any movable shape. */
const OPEN_SHAPES: Readonly<Record<string, string>> = {
  'C major': 'x32010',
  'D major': 'xx0232',
  'D minor': 'xx0231',
  'G major': '320003',
}

/** Slide up the neck to reach any root. */
const MOVABLE_SHAPES: Record<ShapeQuality, readonly MovableShape[]> = {
  major: [
    { nutRoot: 4, frets: '022100' },
    { nutRoot: 9, frets: 'x02220' },
  ],
  minor: [
    { nutRoot: 4, frets: '022000' },
    { nutRoot: 9, frets: 'x02210' },
  ],
  diminished: [
    { nutRoot: 9, frets: 'x0121x' },
    { nutRoot: 2, frets: 'xx0131' },
  ],
}

const isShapeQuality = (quality: string): quality is ShapeQuality => quality in MOVABLE_SHAPES

const readShape = (frets: string, slide = 0): FretPosition[] =>
  [...frets].flatMap((mark, string) => (mark === 'x' ? [] : [{ string, fret: Number(mark) + slide }]))

/** The usual guitar grip for a triad as written notes, or null when this table has none. */
export const guitarShape = ({ root, quality }: NamedChord): number[] | null => {
  if (!isShapeQuality(quality)) return null
  const open = OPEN_SHAPES[`${prettyName(root)} ${quality}`]
  if (open) return readShape(open).map(writtenMidi)
  const options = MOVABLE_SHAPES[quality].map(({ nutRoot, frets }) => readShape(frets, mod12(pitchClassOf(root) - nutRoot)))
  const highestFret = (shape: readonly FretPosition[]) => Math.max(...shape.map(({ fret }) => fret))
  const [best] = options.filter((shape) => highestFret(shape) <= FRET_COUNT).sort((a, b) => highestFret(a) - highestFret(b))
  return best ? best.map(writtenMidi) : null
}
