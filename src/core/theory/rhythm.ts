import type { Translated } from '../i18n/text'

/** Lengths are counted in eighth notes: 2 = a quarter note = one beat. */
export const EIGHTHS_PER_BEAT = 2

export interface RhythmNote {
  /** Eighth notes since the start. */
  readonly at: number
  readonly eighths: number
  readonly isRest: boolean
}

export interface NoteValue {
  readonly eighths: number
  readonly name: Translated
  readonly beats: Translated
}

export const NOTE_VALUES: readonly NoteValue[] = [
  { eighths: 0.5, name: { en: 'Sixteenth', vi: 'Móc kép' }, beats: { en: '¼ beat', vi: '¼ phách' } },
  { eighths: 1, name: { en: 'Eighth', vi: 'Móc đơn' }, beats: { en: '½ beat', vi: '½ phách' } },
  { eighths: 1.5, name: { en: 'Dotted eighth', vi: 'Móc đơn chấm dôi' }, beats: { en: '¾ beat', vi: '¾ phách' } },
  { eighths: 2, name: { en: 'Quarter', vi: 'Nốt đen' }, beats: { en: '1 beat', vi: '1 phách' } },
  { eighths: 3, name: { en: 'Dotted quarter', vi: 'Đen chấm dôi' }, beats: { en: '1½ beats', vi: '1½ phách' } },
  { eighths: 4, name: { en: 'Half', vi: 'Nốt trắng' }, beats: { en: '2 beats', vi: '2 phách' } },
  { eighths: 6, name: { en: 'Dotted half', vi: 'Trắng chấm dôi' }, beats: { en: '3 beats', vi: '3 phách' } },
  { eighths: 8, name: { en: 'Whole', vi: 'Nốt tròn' }, beats: { en: '4 beats', vi: '4 phách' } },
]

/** '2 1 1 r2 | 8' → notes. `r` = rest. Bar lines are only for the reader. */
export const parseRhythm = (text: string): RhythmNote[] => {
  let at = 0
  return text
    .split(' ')
    .filter((token) => token !== '|')
    .map((token) => {
      const isRest = token.startsWith('r')
      const note = { at, eighths: Number(isRest ? token.slice(1) : token), isRest }
      at += note.eighths
      return note
    })
}
