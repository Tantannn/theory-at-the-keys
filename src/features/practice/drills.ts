import type { Text, Translated } from '@/core/i18n/text'
import { itemAt, pickRandom } from '@/core/listUtils'
import { chordName, chordsInKey, spellChord, type ChordQuality, type NamedChord } from '@/core/theory/chords'
import { formatChord, formatMelody, parseMusic } from '@/core/theory/musicText'
import { makeNote, nameOfPitch, prettyName, riseFrom, type NoteName } from '@/core/theory/pitch'
import { CIRCLE_OF_FIFTHS, keyName, spellScale, type Mode } from '@/core/theory/scales'
import type { Clef } from '@/features/notation'
import type { TaskStep } from '@/features/step'
import { tapRhythm } from './rhythmQuestion'
import {
  whyNotInChord,
  whyNotInScale,
  whyNotThisInterval,
  whyNotThisNote,
  whyNotThisNumber,
  whyNotThisQuality,
} from './whyWrong'

export interface Drill {
  /** Saved scores point at this id: never reuse or rename one. */
  readonly id: string
  readonly title: Text
  readonly makeQuestion: () => TaskStep
}

const MIDDLE_C = 60
const EAR_LOWEST = 57
const READING_NOTES: Record<Clef, readonly string[]> = {
  treble: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5'],
  bass: ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4'],
}
const CLEFS: readonly Clef[] = ['treble', 'bass']
const MAJOR_ROOTS = CIRCLE_OF_FIFTHS.map((spot) => spot.major)
/** D♭ minor contains F♭, so players write it as C♯ minor instead. */
const CHORD_ROOTS = MAJOR_ROOTS.filter((root) => root !== 'Db')
const COMMON_KEYS: readonly NoteName[] = ['C', 'G', 'D', 'A', 'F', 'Bb', 'Eb']
const EASY_ROOTS: readonly NoteName[] = ['C', 'D', 'E', 'F', 'G', 'A']
const BASIC_QUALITIES: readonly ChordQuality[] = ['major', 'minor']
const EAR_INTERVALS: readonly { readonly size: number; readonly name: Translated }[] = [
  { size: 3, name: { en: 'Minor third', vi: 'Quãng 3 thứ' } },
  { size: 4, name: { en: 'Major third', vi: 'Quãng 3 trưởng' } },
  { size: 5, name: { en: 'Perfect fourth', vi: 'Quãng 4 đúng' } },
  { size: 7, name: { en: 'Perfect fifth', vi: 'Quãng 5 đúng' } },
  { size: 12, name: { en: 'Octave', vi: 'Quãng 8' } },
]

const CLEF_NAMES: Record<Clef, Translated> = {
  treble: { en: 'treble', vi: 'khóa Sol' },
  bass: { en: 'bass', vi: 'khóa Fa' },
}
const MAJOR: Text = { en: 'Major', vi: 'Trưởng' }
const MINOR: Text = { en: 'Minor', vi: 'Thứ' }
const ANY_ORDER: Text = { en: 'Any order, any octave.', vi: 'Thứ tự nào, quãng 8 nào cũng được.' }

const MODES: readonly Mode[] = ['major', 'minor']
const SCALE_PATTERNS: Record<Mode, Text> = {
  major: { en: 'Whole, whole, half, whole, whole, whole, half.', vi: 'Một, một, nửa, một, một, một, nửa (cung).' },
  minor: {
    en: 'Natural minor: whole, half, whole, whole, half, whole, whole.',
    vi: 'Thứ tự nhiên: một, nửa, một, một, nửa, một, một (cung).',
  },
}

const listNames = (names: readonly NoteName[]) => names.map(prettyName).join(' ')

const explainChord = (chord: NamedChord, names: readonly NoteName[]): Text => ({
  en: `${chordName(chord).en}: ${listNames(names)}.`,
  vi: `${chordName(chord).vi}: ${listNames(names)}.`,
})

const readNote = (): TaskStep => {
  const clef = pickRandom(CLEFS)
  const want = pickRandom(READING_NOTES[clef])
  const note = itemAt(parseMusic(want).flat(), 0)
  return {
    id: 'read-note',
    kind: 'play',
    title: { en: 'Play this note', vi: 'Chơi nốt này' },
    want,
    picture: { kind: 'staff', clef },
    explain: {
      en: `${want.charAt(0)}, on the ${CLEF_NAMES[clef].en} staff.`,
      vi: `${want.charAt(0)}, trên khuông ${CLEF_NAMES[clef].vi}.`,
    },
    whyWrong: (midi) => whyNotThisNote(clef, note, midi),
  }
}

const buildScale = (): TaskStep => {
  const mode = pickRandom(MODES)
  const root = pickRandom(CIRCLE_OF_FIFTHS)[mode]
  const name = keyName({ root, mode })
  const names = [...spellScale({ root, mode }), root]
  return {
    id: 'build-scale',
    kind: 'play',
    title: { en: `Play ${name.en}, going up`, vi: `Chơi gam ${name.vi} đi lên` },
    text: SCALE_PATTERNS[mode],
    want: formatMelody(riseFrom(names, MIDDLE_C)),
    home: root,
    whyWrong: (midi, found) => whyNotInScale(mode, names, midi, found),
    explain: `${listNames(names)}.`,
  }
}

const buildChord = (): TaskStep => {
  const chord = { root: pickRandom(CHORD_ROOTS), quality: pickRandom(BASIC_QUALITIES) }
  const names = spellChord(chord)
  return {
    id: 'build-chord',
    kind: 'play',
    title: { en: `Build ${chordName(chord).en}`, vi: `Dựng hợp âm ${chordName(chord).vi}` },
    text: ANY_ORDER,
    want: formatChord(riseFrom(names, MIDDLE_C)),
    home: chord.root,
    whyWrong: (midi) => whyNotInChord(chord, midi),
    explain: `${listNames(names)}.`,
  }
}

const chordByNumber = (): TaskStep => {
  const root = pickRandom(COMMON_KEYS)
  const musicKey = { root, mode: 'major' } as const
  const chords = chordsInKey(musicKey).slice(0, 6)
  const chord = pickRandom(chords)
  return {
    id: 'chord-by-number',
    kind: 'play',
    title: {
      en: `Play ${chord.roman} in ${prettyName(root)} major`,
      vi: `Chơi hợp âm ${chord.roman} của giọng ${prettyName(root)} trưởng`,
    },
    text: ANY_ORDER,
    want: formatChord(riseFrom(chord.notes, MIDDLE_C)),
    home: chord.root,
    explain: explainChord(chord, chord.notes),
    whyWrong: (midi) => whyNotThisNumber(keyName(musicKey), chord.roman, chords.indexOf(chord) + 1, chord, midi),
  }
}

const hearQuality = (): TaskStep => {
  const chord = { root: pickRandom(EASY_ROOTS), quality: pickRandom(BASIC_QUALITIES) }
  const names = spellChord(chord)
  const isMajor = chord.quality === 'major'
  return {
    id: 'hear-quality',
    kind: 'quiz',
    title: { en: 'Major or minor?', vi: 'Trưởng hay thứ?' },
    ear: formatChord(riseFrom(names, EAR_LOWEST)),
    answer: isMajor ? MAJOR : MINOR,
    others: [isMajor ? MINOR : MAJOR],
    fixedOrder: [MAJOR, MINOR],
    explain: explainChord(chord, names),
    whyWrong: () => whyNotThisQuality(isMajor),
  }
}

const hearInterval = (): TaskStep => {
  const interval = pickRandom(EAR_INTERVALS)
  const low = EAR_LOWEST + Math.floor(Math.random() * 10)
  const notes = [low, low + interval.size].map((midi) => makeNote(nameOfPitch(midi), midi))
  const names = EAR_INTERVALS.map(({ name }) => name)
  return {
    id: 'hear-interval',
    kind: 'quiz',
    title: { en: 'How far apart are these notes?', vi: 'Hai nốt này cách nhau bao xa?' },
    ear: `${formatMelody(notes)} ${formatChord(notes)}`,
    answer: interval.name,
    others: names.filter((name) => name !== interval.name),
    fixedOrder: names,
    explain: {
      en: `${interval.name.en}: ${interval.size} half steps.`,
      vi: `${interval.name.vi}: ${interval.size} nửa cung.`,
    },
    whyWrong: (choice) => whyNotThisInterval(EAR_INTERVALS.find(({ name }) => name === choice) ?? interval, interval.size),
  }
}

/** A new drill = one question maker + one line here. */
export const DRILLS: readonly Drill[] = [
  { id: 'read', title: { en: 'Read a note', vi: 'Đọc nốt' }, makeQuestion: readNote },
  { id: 'rhythm', title: { en: 'Tap a rhythm', vi: 'Gõ tiết tấu' }, makeQuestion: tapRhythm },
  { id: 'scale', title: { en: 'Build a scale', vi: 'Dựng gam' }, makeQuestion: buildScale },
  { id: 'chord', title: { en: 'Build a chord', vi: 'Dựng hợp âm' }, makeQuestion: buildChord },
  { id: 'number', title: { en: 'Chord by number', vi: 'Hợp âm theo số bậc' }, makeQuestion: chordByNumber },
  { id: 'ear-chord', title: { en: 'Hear major or minor', vi: 'Nghe trưởng hay thứ' }, makeQuestion: hearQuality },
  { id: 'ear-interval', title: { en: 'Hear an interval', vi: 'Nghe quãng' }, makeQuestion: hearInterval },
]
