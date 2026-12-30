import { itemAt } from '@/core/listUtils'
import { abcPitch, writeAbc } from '@/core/theory/sheet/abcText'
import { chordsFromRomans, chordSymbol, type KeyChord } from '@/core/theory/chords'
import { makeNote, mod12, pitchClassOf, type Note, type NoteName } from '@/core/theory/pitch'
import { spellScale } from '@/core/theory/scales'
import type { Song } from './songs'

const DEFAULT_EIGHTHS = 2
const LOWEST_TONIC = 56
const OCTAVE_SHIFT: Readonly<Record<string, number>> = { "'": 12, ',': -12 }

/** Everything is timed in eighth notes from the start of the song. */
interface Timed {
  readonly at: number
  readonly eighths: number
}
export interface ScoreNote extends Timed {
  /** null = rest */
  readonly note: Note | null
}
export interface ScoreChord extends Timed {
  readonly chord: KeyChord
}
export interface Score {
  readonly root: NoteName
  readonly beatsPerBar: number
  readonly melody: readonly ScoreNote[]
  readonly chords: readonly ScoreChord[]
}

const readTokens = (text: string, start: number, fallback: number) => {
  let at = start
  return text.split(' ').map((token) => {
    const [name = '', length] = token.split(':')
    const eighths = length === undefined ? fallback : Number(length)
    const timed = { name, at, eighths }
    at += eighths
    return timed
  })
}

const readNote = (name: string, scale: readonly NoteName[], tonic: number): Note | null => {
  if (name === 'r') return null
  const spelled = itemAt(scale, Number(name.charAt(0)) - 1)
  const midi = tonic + mod12(pitchClassOf(spelled) - tonic) + (OCTAVE_SHIFT[name.charAt(1)] ?? 0)
  return makeNote(spelled, midi)
}

/** Put a song in a key: scale steps become notes, Roman numerals become chords. */
export const buildScore = ({ bars, beatsPerBar }: Song, root: NoteName): Score => {
  const key = { root, mode: 'major' } as const
  const scale = spellScale(key)
  const tonic = LOWEST_TONIC + mod12(pitchClassOf(root) - LOWEST_TONIC)
  const barEighths = beatsPerBar * 2
  return {
    root,
    beatsPerBar,
    melody: bars.flatMap(({ melody }, i) =>
      readTokens(melody, i * barEighths, DEFAULT_EIGHTHS).map(({ name, ...timed }) => ({
        ...timed,
        note: readNote(name, scale, tonic),
      })),
    ),
    chords: bars.flatMap(({ chords }, i) =>
      readTokens(chords, i * barEighths, barEighths / chords.split(' ').length).map(({ name, ...timed }) => ({
        ...timed,
        chord: itemAt(chordsFromRomans(key, name), 0),
      })),
    ),
  }
}

/**
 * Chord names go above the staff, Roman numerals below.
 * Song notes are always in the key, so the key signature supplies every sharp and flat.
 */
export const toAbc = ({ root, beatsPerBar, melody, chords }: Score, barsPerLine = 4) =>
  writeAbc(
    melody.map(({ note, at, eighths }) => {
      const chord = chords.find((item) => item.at === at)?.chord
      return {
        at,
        eighths,
        isRest: note === null,
        pitch: note ? abcPitch(note) : '',
        before: chord ? `"${chordSymbol(chord)}""_${chord.roman}"` : '',
      }
    }),
    { beatsPerBar, key: root, barsPerLine },
  )
