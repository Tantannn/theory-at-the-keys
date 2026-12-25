import type { Translated } from '@/core/i18n/text'
import { isBlackKey, letterOf, nameOfPitch, octaveOf } from '@/core/theory/pitch'

const LOWEST_KEY = 48
const HIGHEST_KEY = 83
const BLACK_WIDTH = 0.62

/** Physical computer keys, laid out like a piano from middle C. */
export const COMPUTER_KEYS: Readonly<Record<string, number>> = {
  KeyA: 60,
  KeyW: 61,
  KeyS: 62,
  KeyE: 63,
  KeyD: 64,
  KeyF: 65,
  KeyT: 66,
  KeyG: 67,
  KeyY: 68,
  KeyH: 69,
  KeyU: 70,
  KeyJ: 71,
  KeyK: 72,
  KeyO: 73,
  KeyL: 74,
  KeyP: 75,
  Semicolon: 76,
}

const computerKeyLabels = new Map(
  Object.entries(COMPUTER_KEYS).map(([code, midi]) => [midi, code === 'Semicolon' ? ';' : code.slice(3).toLowerCase()]),
)

export interface PianoKeySpec {
  readonly midi: number
  readonly isBlack: boolean
  /** Read aloud by screen readers. */
  readonly name: Translated
  readonly label: string
  readonly computerKey: string | undefined
  readonly leftPercent: number
  readonly widthPercent: number
}

const allKeys = Array.from({ length: HIGHEST_KEY - LOWEST_KEY + 1 }, (_, i) => LOWEST_KEY + i)
const whiteKeyCount = allKeys.filter((midi) => !isBlackKey(midi)).length

const describeKey = (midi: number): PianoKeySpec => {
  const isBlack = isBlackKey(midi)
  const whitesBelow = allKeys.filter((key) => key < midi && !isBlackKey(key)).length
  const unit = 100 / whiteKeyCount
  const name = nameOfPitch(midi)
  const letter = letterOf(name)
  return {
    midi,
    isBlack,
    name: {
      en: `${name.replace('#', ' sharp').replace('b', ' flat')} ${octaveOf(midi)}`,
      vi: `${name.replace('#', ' thăng').replace('b', ' giáng')} ${octaveOf(midi)}`,
    },
    label: letter === 'C' ? `${letter}${octaveOf(midi)}` : letter,
    computerKey: computerKeyLabels.get(midi),
    leftPercent: (isBlack ? whitesBelow - BLACK_WIDTH / 2 : whitesBelow) * unit,
    widthPercent: isBlack ? unit * BLACK_WIDTH : unit,
  }
}

export const PIANO_KEYS: readonly PianoKeySpec[] = allKeys.map(describeKey)
