import type { Text, Translated } from '@/core/i18n/text'
import { itemAt, pickRandom } from '@/core/listUtils'
import { chordName, chordsFromRomans, chordsInKey, chordSymbol, spellChord, type ChordQuality, type NamedChord } from '@/core/theory/chords'
import { formatChord, formatMelody, parseMusic } from '@/core/theory/musicText'
import { makeNote, nameOfPitch, prettyName, riseFrom, type NoteName } from '@/core/theory/pitch'
import { CIRCLE_OF_FIFTHS, keyName, spellScale, type Mode } from '@/core/theory/scales'
import { voiceProgression } from '@/core/theory/voicing'
import type { Clef } from '@/features/notation'
import type { Instrument } from '@/features/instrument'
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
  readonly makeQuestion: (instrument: Instrument) => TaskStep
}

const MIDDLE_C = 60
const EAR_LOWEST = 57
const READING_NOTES: Record<Clef, readonly string[]> = {
  treble: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5'],
  bass: ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4'],
}
/** Guitar music never uses the bass clef. */
const CLEFS: Record<Instrument, readonly Clef[]> = { piano: ['treble', 'bass'], guitar: ['treble'] }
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
const ANY_ORDER: Text = { en: 'Any order, any [octave](octave).', vi: 'Thứ tự nào, [quãng 8](octave) nào cũng được.' }

const MODES: readonly Mode[] = ['major', 'minor']
const SCALE_PATTERNS: Record<Mode, Text> = {
  major: {
    en: '[Whole](wholeStep), whole, [half](halfStep), whole, whole, whole, half.',
    vi: '[Một](wholeStep), một, [nửa](halfStep), một, một, một, nửa (cung).',
  },
  minor: {
    en: '[Natural minor](naturalMinor): [whole](wholeStep), [half](halfStep), whole, whole, half, whole, whole.',
    vi: '[Thứ tự nhiên](naturalMinor): [một](wholeStep), [nửa](halfStep), một, một, nửa, một, một (cung).',
  },
}

const listNames = (names: readonly NoteName[]) => names.map(prettyName).join(' ')

const explainChord = (chord: NamedChord, names: readonly NoteName[]): Text => ({
  en: `${chordName(chord).en}: ${listNames(names)}.`,
  vi: `${chordName(chord).vi}: ${listNames(names)}.`,
})

const readNote = (instrument: Instrument): TaskStep => {
  const clef = pickRandom(CLEFS[instrument])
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
    title: { en: `Build the [chord](chord) ${chordName(chord).en}`, vi: `Dựng [hợp âm](chord) ${chordName(chord).vi}` },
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
      en: `Play [${chord.roman}](romanNumeral) in ${prettyName(root)} [major](major)`,
      vi: `Chơi hợp âm [${chord.roman}](romanNumeral) của giọng ${prettyName(root)} [trưởng](major)`,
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
    title: { en: '[Major](major) or [minor](minor)?', vi: '[Trưởng](major) hay [thứ](minor)?' },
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
      en: `${interval.name.en}: ${interval.size} [half steps](halfStep).`,
      vi: `${interval.name.vi}: ${interval.size} [nửa cung](halfStep).`,
    },
    whyWrong: (choice) => whyNotThisInterval(EAR_INTERVALS.find(({ name }) => name === choice) ?? interval, interval.size),
  }
}

const EAR_COLORS: readonly { readonly quality: ChordQuality; readonly name: Translated }[] = [
  { quality: 'major', name: { en: 'Major', vi: 'Trưởng' } },
  { quality: 'minor', name: { en: 'Minor', vi: 'Thứ' } },
  { quality: 'diminished', name: { en: 'Diminished', vi: 'Giảm' } },
  { quality: 'augmented', name: { en: 'Augmented', vi: 'Tăng' } },
  { quality: 'seventh', name: { en: 'Seventh (7)', vi: 'Bảy (7)' } },
  { quality: 'majorSeventh', name: { en: 'Major seventh (maj7)', vi: 'Trưởng bảy (maj7)' } },
  { quality: 'minorSeventh', name: { en: 'Minor seventh (m7)', vi: 'Thứ bảy (m7)' } },
]

const hearColor = (): TaskStep => {
  const color = pickRandom(EAR_COLORS)
  const chord = { root: pickRandom(EASY_ROOTS), quality: color.quality }
  const names = spellChord(chord)
  const choices = EAR_COLORS.map(({ name }) => name)
  return {
    id: 'hear-color',
    kind: 'quiz',
    title: { en: 'What kind of chord is this?', vi: 'Đây là loại hợp âm nào?' },
    ear: formatChord(riseFrom(names, EAR_LOWEST)),
    answer: color.name,
    others: choices.filter((name) => name !== color.name),
    fixedOrder: choices,
    explain: explainChord(chord, names),
  }
}

const EAR_PROGRESSIONS = ['I IV V I', 'I V vi IV', 'I vi IV V', 'ii V I'] as const
const EAR_KEYS: readonly NoteName[] = ['C', 'D', 'F', 'G']

const hearProgression = (): TaskStep => {
  const answer = pickRandom(EAR_PROGRESSIONS)
  const root = pickRandom(EAR_KEYS)
  const chords = chordsFromRomans({ root, mode: 'major' }, answer)
  return {
    id: 'hear-progression',
    kind: 'quiz',
    title: { en: 'Which chords do you hear?', vi: 'Bạn nghe thấy tiến trình hợp âm nào?' },
    text: { en: 'Follow the lowest notes, and listen for the moment it gets home.', vi: 'Nghe theo các nốt thấp nhất, và để ý lúc nào thì về đến hợp âm chủ.' },
    ear: voiceProgression(chords).map(formatChord).join(' '),
    answer,
    others: EAR_PROGRESSIONS.filter((romans) => romans !== answer),
    fixedOrder: EAR_PROGRESSIONS,
    explain: `${answer}: ${chords.map(chordSymbol).join(' ')}.`,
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
  { id: 'ear-color', title: { en: 'Hear chord types', vi: 'Nghe loại hợp âm' }, makeQuestion: hearColor },
  { id: 'ear-progression', title: { en: 'Hear a progression', vi: 'Nghe tiến trình hợp âm' }, makeQuestion: hearProgression },
]
