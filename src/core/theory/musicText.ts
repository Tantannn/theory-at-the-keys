import { makeNote, midiOf, octaveOf, type Note, type NoteName } from './pitch'

const NOTE_PATTERN = /^([A-G](?:##?|bb?)?)(\d)$/

const isNoteName = (text: string | undefined): text is NoteName => text !== undefined && /^[A-G](##?|bb?)?$/.test(text)

const parseNote = (text: string): Note => {
  const [, name, octave] = NOTE_PATTERN.exec(text) ?? []
  if (!isNoteName(name)) throw new SyntaxError(`Not a note: "${text}"`)
  return makeNote(name, midiOf(name, Number(octave)))
}

/** Notes that sound together. */
export type Chord = readonly Note[]

/** Lesson notation: "C4 D4" plays one after another, "C4+E4+G4" plays together. */
export const parseMusic = (text: string): Chord[] => text.split(' ').map((group) => group.split('+').map(parseNote))

const formatNotes = (notes: readonly Note[], joiner: string) =>
  notes.map((note) => note.name + octaveOf(note.midi - note.accidental)).join(joiner)

export const formatMelody = (notes: readonly Note[]) => formatNotes(notes, ' ')
export const formatChord = (notes: readonly Note[]) => formatNotes(notes, '+')
