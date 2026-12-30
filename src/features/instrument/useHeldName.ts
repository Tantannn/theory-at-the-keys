import type { Text } from '@/core/i18n/text'
import { chordName, identifyChord } from '@/core/theory/chords'
import { nameOfPitch, prettyName } from '@/core/theory/pitch'
import { useHeldKeys } from './playing/useInstrumentInput'

const NOTES_IN_CHORD = 3

/** What the person is holding right now: a chord name if there is one, else the notes. */
export const useHeldName = (): Text | null => {
  const midis = [...useHeldKeys()].sort((a, b) => a - b)
  if (midis.length === 0) return null
  const chord = midis.length >= NOTES_IN_CHORD ? identifyChord(midis) : null
  return chord ? chordName(chord) : midis.map((midi) => prettyName(nameOfPitch(midi))).join(' ')
}
