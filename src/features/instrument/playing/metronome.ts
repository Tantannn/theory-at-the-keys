import { strongBeats, type Meter } from '@/core/theory/rhythm'
import { scheduleClick, wakeSound } from './engine'

/** Time between starting and the first click, so sound is ready and nobody is caught out. */
export const METRONOME_LEAD_MS = 400
const LOOK_AHEAD_MS = 120
const CHECK_EVERY_MS = 25
/** A sleeping tab wakes up late: skip the beats it missed instead of playing them all at once. */
const TOO_LATE_MS = 50

export interface MetronomeOptions extends Meter {
  readonly bpm: number
}

export interface RunningMetronome {
  /** When beat 0 sounds, on the `performance.now()` clock. */
  readonly startMs: number
  readonly stop: () => void
}

export const beatLengthMs = (bpm: number) => 60_000 / bpm

/** Timers drift, so they only look ahead; the audio clock places each click exactly. */
export const startMetronome = ({ bpm, ...meter }: MetronomeOptions, onBeat: (beat: number) => void): RunningMetronome => {
  wakeSound()
  const startMs = performance.now() + METRONOME_LEAD_MS
  const pending = new Set<number>()
  const accents = new Set(strongBeats(meter))
  let nextBeat = 0

  const announce = (beat: number, inMs: number) => {
    const timer = window.setTimeout(() => {
      pending.delete(timer)
      onBeat(beat)
    }, inMs)
    pending.add(timer)
  }

  const lookAhead = () => {
    const now = performance.now()
    for (; startMs + nextBeat * beatLengthMs(bpm) < now + LOOK_AHEAD_MS; nextBeat += 1) {
      const inMs = startMs + nextBeat * beatLengthMs(bpm) - now
      if (inMs > -TOO_LATE_MS) {
        scheduleClick(Math.max(0, inMs), accents.has(nextBeat % meter.beatsPerBar))
        announce(nextBeat, inMs)
      }
    }
  }

  const ticker = window.setInterval(lookAhead, CHECK_EVERY_MS)
  return {
    startMs,
    stop: () => {
      window.clearInterval(ticker)
      pending.forEach((timer) => window.clearTimeout(timer))
    },
  }
}
