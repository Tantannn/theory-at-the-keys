import { describe, expect, it } from 'vitest'
import { chordsInKey, identifyChord } from '@/core/theory/chords'
import { CIRCLE_OF_FIFTHS } from '@/core/theory/scales'
import { guitarShape } from '../chordShapes'
import { FRET_COUNT, placeEach, placeTogether, writtenMidi } from '../fretboard'

const tabOf = (midis: readonly number[]) => {
  const placed = new Map(placeTogether(midis).map(({ at }) => [at.string, at.fret]))
  return [0, 1, 2, 3, 4, 5].map((string) => placed.get(string) ?? 'x').join('')
}

const allKeys = CIRCLE_OF_FIFTHS.flatMap(({ major, minor }) => [
  { root: major, mode: 'major' as const },
  { root: minor, mode: 'minor' as const },
])

describe('guitar', () => {
  it('finds the shapes guitarists use for open chords', () => {
    expect(tabOf(guitarShape({ root: 'C', quality: 'major' })!)).toBe('x32010')
    expect(tabOf(guitarShape({ root: 'E', quality: 'minor' })!)).toBe('022000')
    expect(tabOf(guitarShape({ root: 'F', quality: 'major' })!)).toBe('133211')
  })

  it.each(allKeys)('has a playable shape with the right notes for every chord in $root $mode', (key) => {
    chordsInKey(key).forEach((chord) => {
      const shape = guitarShape(chord)!
      expect(identifyChord(shape)).toMatchObject({ quality: chord.quality, isInverted: false })
      const placed = placeTogether(shape)
      expect(new Set(placed.map(({ at }) => at.string)).size).toBe(shape.length)
      expect(placed.map(({ at }) => writtenMidi(at))).toEqual(shape)
      expect(placed.every(({ at }) => at.fret <= FRET_COUNT)).toBe(true)
    })
  })

  it('places C on fret 3 of the A string', () => {
    expect(placeEach([60])).toEqual([{ midi: 60, at: { string: 1, fret: 3 } }])
  })
})
