import type { Hands } from '@/core/theory/sheet/abcText'
import { EIGHTHS_PER_BEAT } from '@/core/theory/rhythm'
import { parsePedal, parseSheet, type Dynamic, type PedalSpan, type SheetNote } from '@/core/theory/sheet/scoreText'
import { beatLengthMs, type MusicEvent } from '@/features/instrument'
import type { ScoreText } from '../types'

const VELOCITY = 0.65
const VELOCITIES: Record<Dynamic, number> = { pp: 0.15, p: 0.3, mp: 0.45, mf: 0.6, f: 0.85, ff: 1 }
const ACCENT_BOOST = 0.3
/** Staccato: let go before half the length is over. */
const STACCATO_RATIO = 0.45

export const readHands = ({ right, left }: ScoreText): Hands => ({
  right: parseSheet(right),
  left: left === undefined ? [] : parseSheet(left),
})

export const readPedal = ({ pedal }: ScoreText) => (pedal === undefined ? [] : parsePedal(pedal))

/** A tied note rings through the notes it is tied to. */
const heldEighths = (hand: readonly SheetNote[], index: number): number => {
  const note = hand[index]
  if (!note) return 0
  return note.eighths + (note.isTied ? heldEighths(hand, index + 1) : 0)
}

/** Under the pedal a note rings on until the foot comes up, whatever the finger does. */
const pedalledEighths = (note: SheetNote, held: number, pedal: readonly PedalSpan[]) => {
  const span = pedal.find(({ from, to }) => from <= note.at && note.at < to)
  return span ? Math.max(held, span.to - note.at) : null
}

export const HANDS = ['both', 'right', 'left'] as const
export type HandChoice = (typeof HANDS)[number]

interface PlayOptions {
  readonly bpm: number
  readonly pedal: readonly PedalSpan[]
  readonly isMuted: boolean
}

const handEvents = (hand: readonly SheetNote[], { bpm, pedal, isMuted }: PlayOptions): MusicEvent[] => {
  const eighthMs = beatLengthMs(bpm) / EIGHTHS_PER_BEAT
  return hand.map((note, i) => {
    const held = heldEighths(hand, i) * (note.isStaccato ? STACCATO_RATIO : 1)
    const pedalled = pedalledEighths(note, held, pedal)
    // The second note of a tie is not struck again.
    const isSilent = isMuted || hand[i - 1]?.isTied === true
    return {
      midis: isSilent ? [] : note.chord.map(({ midi }) => midi),
      atMs: note.at * eighthMs,
      lengthMs: (pedalled ?? held) * eighthMs,
      velocity: velocityOf(note),
      isPedalled: pedalled !== null,
    }
  })
}

const velocityOf = ({ dynamic, isAccented }: SheetNote) =>
  Math.min(1, (dynamic === null ? VELOCITY : VELOCITIES[dynamic]) + (isAccented ? ACCENT_BOOST : 0))

/** One event per note of the right hand, then of the left, rests included. */
export const scoreEvents = (score: ScoreText, bpm: number, hand: HandChoice = 'both'): MusicEvent[] => {
  const { right, left } = readHands(score)
  const pedal = readPedal(score)
  return [
    ...handEvents(right, { bpm, pedal, isMuted: hand === 'left' }),
    ...handEvents(left, { bpm, pedal, isMuted: hand === 'right' }),
  ]
}

/** Triplet lengths are not exact, so a note counts as over a hair early. */
const ROUNDING = 0.01

export const isSoundingAt = ({ at, eighths }: SheetNote, now: number) => at <= now && now < at + eighths - ROUNDING
