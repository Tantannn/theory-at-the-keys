import { textIn, type Text, type Translated } from '@/core/i18n/text'
import { itemAt } from '@/core/listUtils'
import { chordName, type NamedChord } from '@/core/theory/chords'
import { isBlackKey, makeNote, mod12, pitchClassOf, prettyName, type Note, type NoteName } from '@/core/theory/pitch'
import type { Mode } from '@/core/theory/scales'
import type { Clef } from '@/features/notation'

const HALF_STEPS_IN: Record<Mode, readonly number[]> = { major: [2, 2, 1, 2, 2, 2, 1], minor: [2, 1, 2, 2, 1, 2, 2] }
/** Each clef sign marks one line of its staff. */
const CLEF_LINES: Record<Clef, Note> = { treble: makeNote('G', 67), bass: makeNote('F', 53) }

const halfSteps = (count: number): Translated => ({
  en: `${count} half step${count === 1 ? '' : 's'}`,
  vi: `${count} nửa cung`,
})

/** The short way round, because any octave is accepted: -5 to 6. */
const distanceFrom = (name: NoteName, midi: number) => {
  const up = mod12(midi - pitchClassOf(name))
  return up > 6 ? up - 12 : up
}

const whereFrom = (name: NoteName, midi: number): Translated => {
  const distance = distanceFrom(name, midi)
  const from = prettyName(name)
  if (distance === 0) return { en: `It is ${from} again.`, vi: `Nó vẫn là ${from}.` }
  const size = halfSteps(Math.abs(distance))
  return {
    en: `It is ${size.en} ${distance > 0 ? 'above' : 'below'} ${from}.`,
    vi: `Nó ${distance > 0 ? 'cao' : 'thấp'} hơn ${from} ${size.vi}.`,
  }
}

export const whyNotThisNote = (clef: Clef, want: Note, midi: number): Text => {
  if (isBlackKey(midi)) {
    return {
      en: 'The note has no ♯ or ♭ in front of it, so its name is a plain letter.',
      vi: 'Trước nốt không có dấu ♯ hay ♭, nên tên của nó chỉ là một chữ cái.',
    }
  }
  const line = CLEF_LINES[clef]
  const places = want.position - line.position
  if (places === 0) {
    return { en: `The clef marks the ${line.name} line, and this note sits on it.`, vi: `Khóa nhạc đánh dấu dòng ${line.name}, và nốt này nằm ngay trên dòng đó.` }
  }
  const count = Math.abs(places)
  return {
    en: `The clef marks the ${line.name} line. Count every line and space: this note is ${count} ${places > 0 ? 'above' : 'below'} it.`,
    vi: `Khóa nhạc đánh dấu dòng ${line.name}. Đếm từng dòng và từng khe: nốt này ở ${places > 0 ? 'trên' : 'dưới'} dòng đó ${count} bậc.`,
  }
}

/** `names` is the whole scale, `found` how many of its notes are already played. */
export const whyNotInScale = (mode: Mode, names: readonly NoteName[], midi: number, found: number): Text => {
  if (found === 0) {
    const home = prettyName(itemAt(names, 0))
    return { en: `A scale starts on its home note, ${home}.`, vi: `Gam bắt đầu từ nốt chủ, ${home}.` }
  }
  const before = itemAt(names, found - 1)
  const size = halfSteps(itemAt(HALF_STEPS_IN[mode], found - 1))
  const where = whereFrom(before, midi)
  return {
    en: `${where.en} The pattern needs ${size.en} above ${prettyName(before)} here.`,
    vi: `${where.vi} Ở đây công thức cần cao hơn ${prettyName(before)} ${size.vi}.`,
  }
}

const describeThird = (isMajor: boolean): Translated =>
  isMajor
    ? { en: 'the major third, one half step too high', vi: 'quãng 3 trưởng, cao hơn nửa cung' }
    : { en: 'the minor third, one half step too low', vi: 'quãng 3 thứ, thấp hơn nửa cung' }

/** For major and minor chords. */
export const whyNotInChord = (chord: NamedChord, midi: number): Text => {
  const root = prettyName(chord.root)
  const third = chord.quality === 'major' ? 4 : 3
  const name = chordName(chord)
  const rule: Translated = {
    en: `${name.en} is ${root} plus the notes ${third} and 7 half steps above it.`,
    vi: `${name.vi} gồm ${root} và hai nốt cao hơn nó ${third} và 7 nửa cung.`,
  }
  const distance = distanceFrom(chord.root, midi)
  const isOtherThird = distance === 7 - third
  const where = whereFrom(chord.root, midi)
  if (!isOtherThird) return { en: `${where.en} ${rule.en}`, vi: `${where.vi} ${rule.vi}` }
  const mistake = describeThird(distance === 4)
  return { en: `That is ${mistake.en}. ${rule.en}`, vi: `Đó là ${mistake.vi}. ${rule.vi}` }
}

/** `degree` counts from 1. */
export const whyNotThisNumber = (key: Translated, roman: string, degree: number, chord: NamedChord, midi: number): Text => {
  const name = chordName(chord)
  const why = whyNotInChord(chord, midi)
  return {
    en: `${textIn('en', why)} ${roman} starts on note ${degree} of ${key.en}, so it is ${name.en}.`,
    vi: `${textIn('vi', why)} ${roman} bắt đầu từ nốt thứ ${degree} của ${key.vi}, nên nó là ${name.vi}.`,
  }
}

export const whyNotThisQuality = (isMajor: boolean): Text =>
  isMajor
    ? {
        en: 'The middle note is 4 half steps above the lowest, which sounds bright. A minor chord has 3.',
        vi: 'Nốt giữa cao hơn nốt thấp nhất 4 nửa cung, nghe sáng. Hợp âm thứ chỉ có 3.',
      }
    : {
        en: 'The middle note is 3 half steps above the lowest, which sounds darker. A major chord has 4.',
        vi: 'Nốt giữa cao hơn nốt thấp nhất 3 nửa cung, nghe tối hơn. Hợp âm trưởng có 4.',
      }

interface NamedInterval {
  readonly size: number
  readonly name: Translated
}

export const whyNotThisInterval = (picked: NamedInterval, size: number): Text => {
  const isTooWide = picked.size > size
  const steps = halfSteps(picked.size)
  return {
    en: `${picked.name.en} is ${steps.en}. These two notes are ${isTooWide ? 'closer together' : 'further apart'}. Listen again.`,
    vi: `${picked.name.vi} là ${steps.vi}. Hai nốt này ${isTooWide ? 'gần nhau hơn' : 'xa nhau hơn'}. Nghe lại nhé.`,
  }
}
