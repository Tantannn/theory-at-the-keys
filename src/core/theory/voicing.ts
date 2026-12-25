import { itemAt } from '../listUtils'
import type { SpelledChord } from './chords'
import type { Chord } from './musicText'
import { makeNote, pitchClassOf, riseFrom } from './pitch'

const FIRST_HAND_SHAPE = [60, 64, 67]
const START_POINTS = [55, 60, 65]
const BASS_C = 48

const inversionsOf = ({ notes }: SpelledChord) =>
  notes.flatMap((_, i) => START_POINTS.map((from) => riseFrom([...notes.slice(i), ...notes.slice(0, i)], from)))

const handTravel = (shape: Chord, previous: readonly number[]) =>
  shape.reduce((sum, note, i) => sum + Math.abs(note.midi - itemAt(previous, i)), 0)

/** Play triads the way a pianist does: root in the left hand, right hand moving as little as possible. */
export const voiceProgression = (chords: readonly SpelledChord[]): Chord[] => {
  let previous: readonly number[] = FIRST_HAND_SHAPE
  return chords.map((chord) => {
    const hand = inversionsOf(chord).reduce((best, shape) =>
      handTravel(shape, previous) < handTravel(best, previous) ? shape : best,
    )
    previous = hand.map((note) => note.midi)
    const bass = makeNote(chord.root, BASS_C + pitchClassOf(chord.root))
    return hand.some((note) => note.midi === bass.midi) ? hand : [bass, ...hand]
  })
}
