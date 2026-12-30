import { parseMusic, type Chord } from '../musicText'

/** From very soft to very loud. */
export const DYNAMICS = ['pp', 'p', 'mp', 'mf', 'f', 'ff'] as const
export type Dynamic = (typeof DYNAMICS)[number]

/** One note, chord or rest of one hand, timed in eighth notes. */
export interface SheetNote {
  readonly at: number
  readonly eighths: number
  /** Empty = rest. */
  readonly chord: Chord
  readonly isTriplet: boolean
  readonly isStaccato: boolean
  readonly isAccented: boolean
  /** Held into the next note. */
  readonly isTied: boolean
  readonly opensSlur: boolean
  readonly closesSlur: boolean
  /** Under an 8va sign: written an octave lower than it sounds. */
  readonly isOctaveUp: boolean
  /** The last loudness sign, or null before any. */
  readonly dynamic: Dynamic | null
  /** The sign is written at this very note. */
  readonly isDynamicNew: boolean
  /** 1 = thumb … 5 = little finger. */
  readonly finger: number | null
}

/** The pedal is down from one moment to another, in eighth notes. */
export interface PedalSpan {
  readonly from: number
  readonly to: number
}

const TOKEN = /^(\(?)([^:]+):(t|[\d.]+)([sa-]*)(?:\^([1-5]))?(\)?)$/
const OCTAVE_START = '8va['
const OCTAVE_END = ']'
const TRIPLET_EIGHTHS = 2 / 3

/** Three triplet notes must end exactly on the beat, not a rounding error away from it. */
const snapToGrid = (at: number) => Math.round(at * 12) / 12

/**
 * 'C4:2 E4+G4:1.5 r:0.5 | A4:t' → notes: pitch as it sounds, then length in eighths. `r` = rest, `t` = triplet eighth.
 * After the length: `s` staccato, `a` accent, `-` tie, `^1` finger. `(` and `)` around a slur, `8va[` and `]` around high notes.
 * A loudness sign on its own (`p`, `mf`, `f`) counts from the next note on.
 */
export const parseSheet = (text: string): SheetNote[] => {
  let at = 0
  let isOctaveUp = false
  let dynamic: Dynamic | null = null
  let isDynamicNew = false
  return text.split(' ').flatMap((token) => {
    if (token === '|') return []
    if (token === OCTAVE_START || token === OCTAVE_END) {
      isOctaveUp = token === OCTAVE_START
      return []
    }
    const sign = DYNAMICS.find((name) => name === token)
    if (sign) {
      dynamic = sign
      isDynamicNew = true
      return []
    }
    const [, open = '', pitch = '', length = '', signs = '', finger, close = ''] = TOKEN.exec(token) ?? []
    if (pitch === '') throw new SyntaxError(`Not a sheet note: "${token}"`)
    const isTriplet = length === 't'
    const note = {
      at,
      eighths: isTriplet ? TRIPLET_EIGHTHS : Number(length),
      chord: pitch === 'r' ? [] : parseMusic(pitch).flat(),
      isTriplet,
      isStaccato: signs.includes('s'),
      isAccented: signs.includes('a'),
      isTied: signs.includes('-'),
      opensSlur: open !== '',
      closesSlur: close !== '',
      isOctaveUp,
      dynamic,
      isDynamicNew,
      finger: finger === undefined ? null : Number(finger),
    }
    at = snapToGrid(at + note.eighths)
    isDynamicNew = false
    return [note]
  })
}

/** '0-8 8-16' = down for the first bar, then changed for the second. */
export const parsePedal = (text: string): PedalSpan[] =>
  text.split(' ').map((span) => {
    const [from = NaN, to = NaN] = span.split('-').map(Number)
    if (!(from < to)) throw new SyntaxError(`Not a pedal span: "${span}"`)
    return { from, to }
  })
