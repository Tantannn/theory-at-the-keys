import type { Translated } from '../i18n/text'
import { prettyName, spellFrom, type NoteName } from './pitch'

export type Mode = 'major' | 'minor'

export interface MusicKey {
  readonly root: NoteName
  readonly mode: Mode
}

const MODE_NAMES: Record<Mode, Translated> = {
  major: { en: 'major', vi: 'trưởng' },
  minor: { en: 'minor', vi: 'thứ' },
}

/** 'G major' */
export const keyName = ({ root, mode }: MusicKey): Translated => ({
  en: `${prettyName(root)} ${MODE_NAMES[mode].en}`,
  vi: `${prettyName(root)} ${MODE_NAMES[mode].vi}`,
})

const SCALE_HALF_STEPS: Record<Mode, readonly number[]> = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
}

export const spellScale = ({ root, mode }: MusicKey) =>
  SCALE_HALF_STEPS[mode].map((halfSteps, step) => spellFrom(root, step, halfSteps))

interface CircleSpot {
  readonly major: NoteName
  readonly minor: NoteName
  /** Sharps (+) or flats (-) in the key signature. */
  readonly signature: number
}

/** Clockwise from C. */
export const CIRCLE_OF_FIFTHS: readonly CircleSpot[] = [
  { major: 'C', minor: 'A', signature: 0 },
  { major: 'G', minor: 'E', signature: 1 },
  { major: 'D', minor: 'B', signature: 2 },
  { major: 'A', minor: 'F#', signature: 3 },
  { major: 'E', minor: 'C#', signature: 4 },
  { major: 'B', minor: 'G#', signature: 5 },
  { major: 'F#', minor: 'D#', signature: 6 },
  { major: 'Db', minor: 'Bb', signature: -5 },
  { major: 'Ab', minor: 'F', signature: -4 },
  { major: 'Eb', minor: 'C', signature: -3 },
  { major: 'Bb', minor: 'G', signature: -2 },
  { major: 'F', minor: 'D', signature: -1 },
]

export const signatureOf = ({ root, mode }: MusicKey) =>
  CIRCLE_OF_FIFTHS.find((spot) => spot[mode] === root)?.signature ?? 0

export const describeSignature = (signature: number): Translated => {
  if (signature === 0) return { en: 'no sharps or flats', vi: 'không có dấu thăng hay giáng' }
  const count = Math.abs(signature)
  const isSharp = signature > 0
  return {
    en: `${count} ${isSharp ? 'sharp' : 'flat'}${count > 1 ? 's' : ''}`,
    vi: `${count} dấu ${isSharp ? 'thăng' : 'giáng'}`,
  }
}
