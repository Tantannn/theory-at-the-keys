import type { Note } from '@/core/theory/pitch'
import { voiceChords, type Instrument, type MusicEvent } from '@/features/instrument'
import type { Score } from './songScore'

export const PARTS = ['both', 'melody', 'chords'] as const
export type Part = (typeof PARTS)[number]

export interface SongEvent extends MusicEvent {
  readonly notes: readonly Note[]
  /** Place in the melody, to light up on the sheet. null = a chord. */
  readonly melodyIndex: number | null
}

interface PlaybackOptions {
  readonly instrument: Instrument
  readonly part: Part
  readonly bpm: number
}

const MELODY_VELOCITY = 0.75
const CHORD_VELOCITY = 0.35

export const songEvents = ({ melody, chords }: Score, { instrument, part, bpm }: PlaybackOptions): SongEvent[] => {
  const eighthMs = 30_000 / bpm

  const melodyEvents = melody.flatMap(({ note, at, eighths }, melodyIndex) => {
    if (!note) return []
    const timing = { atMs: at * eighthMs, lengthMs: eighths * eighthMs }
    return [{ ...timing, midis: [note.midi], notes: [note], velocity: MELODY_VELOCITY, melodyIndex }]
  })
  if (part === 'melody') return melodyEvents

  const melodyDuring = (at: number, eighths: number) =>
    melody.flatMap((item) => (item.note && item.at < at + eighths && item.at + item.eighths > at ? [item.note.midi] : []))
  /** The left hand stays under the tune. A guitar grip stays whole, minus notes the tune is using. */
  const fitsUnder = (tune: readonly number[], midi: number) =>
    instrument === 'guitar' ? !tune.includes(midi) : midi < Math.min(...tune)

  const voicings = voiceChords(instrument, chords.map(({ chord }) => chord))
  const chordEvents = chords.map(({ at, eighths }, i) => {
    const tune = part === 'chords' ? [] : melodyDuring(at, eighths)
    const notes = (voicings[i] ?? []).filter(({ midi }) => fitsUnder(tune, midi))
    const timing = { atMs: at * eighthMs, lengthMs: eighths * eighthMs }
    return { ...timing, midis: notes.map(({ midi }) => midi), notes, velocity: CHORD_VELOCITY, melodyIndex: null }
  })
  return part === 'chords' ? chordEvents : [...chordEvents, ...melodyEvents]
}
