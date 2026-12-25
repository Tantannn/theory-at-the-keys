import type { SpelledChord } from '@/core/theory/chords'
import type { Chord } from '@/core/theory/musicText'
import { makeNote, nameOfPitch, riseFrom } from '@/core/theory/pitch'
import { voiceProgression } from '@/core/theory/voicing'
import { guitarShape } from './guitar/chordShapes'
import type { Instrument } from './instrumentStore'

const PIANO_CHORD_FROM = 57

/** A chord the way this instrument usually plays it: a compact triad, or a full guitar grip. */
export const voiceChord = (instrument: Instrument, chord: SpelledChord): Chord => {
  const shape = instrument === 'guitar' ? guitarShape(chord) : null
  if (shape) return shape.map((midi) => makeNote(nameOfPitch(midi, chord.notes), midi))
  return riseFrom(chord.notes, PIANO_CHORD_FROM)
}

export const voiceChords = (instrument: Instrument, chords: readonly SpelledChord[]): Chord[] =>
  instrument === 'guitar' ? chords.map((chord) => voiceChord(instrument, chord)) : voiceProgression(chords)
