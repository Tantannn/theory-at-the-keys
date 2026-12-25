export interface FretPosition {
  /** 0 = low E, 5 = high E. */
  readonly string: number
  /** 0 = open string. */
  readonly fret: number
}

export interface PlacedNote {
  /** The note as written in lessons and on the staff. */
  readonly midi: number
  readonly at: FretPosition
}

/** Sounding pitches of the open strings: E2 A2 D3 G3 B3 E4. */
export const OPEN_STRINGS: readonly number[] = [40, 45, 50, 55, 59, 64]
export const FRET_COUNT = 12
/** Guitar music is written one octave higher than it sounds. */
export const WRITTEN_ABOVE_SOUNDING = 12
/** Other octaves to try when the normal one doesn't fit, with a cost so they lose near-ties. */
const OCTAVE_CHOICES = [
  { shift: -WRITTEN_ABOVE_SOUNDING, cost: 0 },
  { shift: 0, cost: 40 },
  { shift: -2 * WRITTEN_ABOVE_SOUNDING, cost: 40 },
]
const STRETCH_COST = 10

const openPitch = (string: number) => OPEN_STRINGS[string] ?? 0
export const soundingPitch = ({ string, fret }: FretPosition) => openPitch(string) + fret
export const writtenMidi = (at: FretPosition) => soundingPitch(at) + WRITTEN_ABOVE_SOUNDING

/** Written notes from the open low E to fret 12 on the high E. */
export const GUITAR_RANGE = { low: 52, high: 88 } as const

/** Every way to play rising pitches with one note per string. */
const fingeringsOf = (pitches: readonly number[], fromString = 0): FretPosition[][] => {
  const [lowest, ...higher] = pitches
  if (lowest === undefined) return [[]]
  return OPEN_STRINGS.flatMap((open, string) => {
    const fret = lowest - open
    if (string < fromString || fret < 0 || fret > FRET_COUNT) return []
    return fingeringsOf(higher, string + 1).map((rest) => [{ string, fret }, ...rest])
  })
}

/** Small stretches near the nut are easiest. Open strings need no finger, so they don't count. */
const effortOf = (fingering: readonly FretPosition[]) => {
  const frets = fingering.map(({ fret }) => fret).filter((fret) => fret > 0)
  if (frets.length === 0) return 0
  const highest = Math.max(...frets)
  return (highest - Math.min(...frets)) * STRETCH_COST + highest
}

const placeAlone = (midi: number): PlacedNote => {
  const [low, high] = [openPitch(0), openPitch(OPEN_STRINGS.length - 1) + FRET_COUNT]
  let pitch = midi - WRITTEN_ABOVE_SOUNDING
  while (pitch < low) pitch += 12
  while (pitch > high) pitch -= 12
  const string = OPEN_STRINGS.findLastIndex((open) => open <= pitch)
  return { midi, at: { string, fret: pitch - openPitch(string) } }
}

/** Where to put notes that sound together: the easiest hand shape, or note by note if there is none. */
export const placeTogether = (midis: readonly number[]): PlacedNote[] => {
  const written = [...new Set(midis)].sort((a, b) => a - b)
  const options = OCTAVE_CHOICES.flatMap(({ shift, cost }) =>
    fingeringsOf(written.map((midi) => midi + shift)).map((fingering) => ({ fingering, effort: effortOf(fingering) + cost })),
  )
  const [first, ...others] = options
  if (!first) return written.map(placeAlone)
  const easiest = others.reduce((best, option) => (option.effort < best.effort ? option : best), first)
  return easiest.fingering.map((at, i) => ({ midi: written[i] ?? writtenMidi(at), at }))
}

/** Melody notes: each at its lowest fret. */
export const placeEach = (midis: readonly number[]) => midis.map(placeAlone)
