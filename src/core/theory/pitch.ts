import { itemAt } from '../listUtils'

export const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const
const ACCIDENTALS = ['bb', 'b', '', '#', '##'] as const

export type Letter = (typeof LETTERS)[number]
export type NoteName = `${Letter}${(typeof ACCIDENTALS)[number]}`

export interface Note {
  readonly name: NoteName
  readonly letter: Letter
  /** Half steps the letter is raised (+) or lowered (-). */
  readonly accidental: number
  readonly midi: number
  /** Letter steps above C0. One unit = one line or space on the staff. */
  readonly position: number
}

const NATURAL_PITCH: Record<Letter, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }
const DEFAULT_NAMES: readonly NoteName[] = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
const BLACK_PITCHES = new Set([1, 3, 6, 8, 10])

export const mod12 = (n: number) => ((n % 12) + 12) % 12
export const isBlackKey = (midi: number) => BLACK_PITCHES.has(mod12(midi))
export const letterAt = (index: number) => itemAt(LETTERS, index % 7)
export const octaveOf = (midi: number) => Math.floor(midi / 12) - 1

export const letterOf = (name: NoteName) => itemAt(LETTERS, LETTERS.findIndex((letter) => name.startsWith(letter)))
export const accidentalOf = (name: NoteName) => [...name.slice(1)].reduce((sum, sign) => sum + (sign === '#' ? 1 : -1), 0)
export const pitchClassOf = (name: NoteName) => mod12(NATURAL_PITCH[letterOf(name)] + accidentalOf(name))

/** The octave belongs to the letter, so ('Cb', 5) is the same key as ('B', 4). */
export const midiOf = (name: NoteName, octave: number) =>
  12 * (octave + 1) + NATURAL_PITCH[letterOf(name)] + accidentalOf(name)

/** 'Bb' → 'B♭' for display. */
export const prettyName = (name: NoteName) => name.charAt(0) + name.slice(1).replaceAll('#', '♯').replaceAll('b', '♭')

export const nameOfPitch = (midi: number, preferred: readonly NoteName[] = []): NoteName =>
  preferred.find((name) => pitchClassOf(name) === mod12(midi)) ?? itemAt(DEFAULT_NAMES, mod12(midi))

/** The octave follows the letter: C♭5 and B4 are one key but sit on different staff lines. */
export const makeNote = (name: NoteName, midi: number): Note => {
  const accidental = accidentalOf(name)
  const letter = letterOf(name)
  return { name, letter, accidental, midi, position: octaveOf(midi - accidental) * 7 + LETTERS.indexOf(letter) }
}

/**
 * Name a pitch by its letter distance from the root, then add whatever accidental is needed.
 * This is why F major contains B♭ and never A♯.
 */
export const spellFrom = (root: NoteName, letterSteps: number, halfSteps: number): NoteName => {
  const letter = letterAt(LETTERS.indexOf(letterOf(root)) + letterSteps)
  const raise = mod12(pitchClassOf(root) + halfSteps - NATURAL_PITCH[letter] + 6) - 6
  return `${letter}${itemAt(ACCIDENTALS, raise + 2)}`
}

/** Place names as rising notes, starting at or above `fromMidi`. */
export const riseFrom = (names: readonly NoteName[], fromMidi: number): Note[] => {
  let lowest = fromMidi
  return names.map((name) => {
    const midi = lowest + mod12(pitchClassOf(name) - lowest)
    lowest = midi + 1
    return makeNote(name, midi)
  })
}
