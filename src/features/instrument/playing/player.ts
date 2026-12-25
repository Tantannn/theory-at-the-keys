import type { Chord } from '@/core/theory/musicText'

/** Milliseconds per note or chord; an array gives each its own length. */
export type Tempo = number | readonly number[]

/** Notes that start together. */
export interface MusicEvent {
  readonly midis: readonly number[]
  readonly atMs: number
  readonly lengthMs: number
  readonly velocity: number
  /** Rings right up to the next note, as under the pedal. */
  readonly isPedalled?: boolean
}

export interface PlayListeners {
  readonly onEvent?: (index: number) => void
  /** Runs once, at the end or when something else stops the music. */
  readonly onStop?: () => void
}

interface PlayerDeps {
  readonly start: (midis: readonly number[], velocity: number) => void
  readonly stop: (midis: readonly number[]) => void
}

const NOTE_MS = 420
const CHORD_MS = 950
/** Lift slightly early so repeated notes are heard as separate. */
const HOLD_RATIO = 0.93

const lengthOf = (chord: Chord, index: number, tempo?: Tempo) => {
  const fallback = chord.length > 1 ? CHORD_MS : NOTE_MS
  return (typeof tempo === 'number' ? tempo : tempo?.[index]) ?? fallback
}

/** Lesson music is one thing after another. */
export const eventsInRow = (music: readonly Chord[], tempo?: Tempo): MusicEvent[] => {
  let atMs = 0
  return music.map((chord, i) => {
    const lengthMs = lengthOf(chord, i, tempo)
    const event = { midis: chord.map(({ midi }) => midi), atMs, lengthMs, velocity: chord.length > 2 ? 0.5 : 0.7 }
    atMs += lengthMs
    return event
  })
}

/** Plays one piece at a time: starting another stops the first. */
export const createPlayer = ({ start, stop }: PlayerDeps) => {
  const sounding = new Set<number>()
  let timers: number[] = []
  let onStop: (() => void) | undefined

  const stopAll = () => {
    timers.forEach((timer) => window.clearTimeout(timer))
    timers = []
    if (sounding.size > 0) stop([...sounding])
    sounding.clear()
    const notify = onStop
    onStop = undefined
    notify?.()
  }

  const startEvent = ({ midis, velocity }: MusicEvent) => {
    midis.forEach((midi) => sounding.add(midi))
    start(midis, velocity)
  }

  const stopEvent = ({ midis }: MusicEvent) => {
    midis.forEach((midi) => sounding.delete(midi))
    stop(midis)
  }

  const play = (events: readonly MusicEvent[], listeners: PlayListeners = {}) => {
    stopAll()
    onStop = listeners.onStop
    const after = (ms: number, run: () => void) => timers.push(window.setTimeout(run, ms))
    events.forEach((event, i) => {
      after(event.atMs, () => {
        startEvent(event)
        listeners.onEvent?.(i)
      })
      after(event.atMs + event.lengthMs * (event.isPedalled ? 1 : HOLD_RATIO), () => stopEvent(event))
    })
    after(Math.max(0, ...events.map(({ atMs, lengthMs }) => atMs + lengthMs)), stopAll)
  }

  return { play, stop: stopAll }
}
