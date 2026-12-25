import { useState } from 'react'
import { EIGHTHS_PER_BEAT, type RhythmNote } from '@/core/theory/rhythm'
import { beatLengthMs, METRONOME_LEAD_MS, playEvents, stopMusic, useMetronome } from '@/features/instrument'

export const RHYTHM_MIDI = 67
export const DEFAULT_BPM = 80

interface RhythmDemoInput {
  readonly notes: readonly RhythmNote[]
  readonly beatsPerBar: number
  readonly bpm: number
}

/** Plays a rhythm on one note, over the metronome. */
export const useRhythmDemo = ({ notes, beatsPerBar, bpm }: RhythmDemoInput) => {
  const metronome = useMetronome()

  /** Place on the sheet, rests included. */
  const [nowIndex, setNowIndex] = useState<number | null>(null)

  /** When the first note sounds, on the `performance.now()` clock. */
  const [startMs, setStartMs] = useState<number | null>(null)

  const play = () => {
    const eighthMs = beatLengthMs(bpm) / EIGHTHS_PER_BEAT
    // A rest is an event with no notes, so the sheet can show it passing.
    const events = notes.map(({ at, eighths, isRest }) => ({
      midis: isRest ? [] : [RHYTHM_MIDI],
      atMs: METRONOME_LEAD_MS + at * eighthMs,
      lengthMs: eighths * eighthMs,
      velocity: 0.7,
    }))
    playEvents(events, {
      onEvent: setNowIndex,
      onStop: () => {
        metronome.stop()
        setNowIndex(null)
        setStartMs(null)
      },
    })
    setStartMs(metronome.start({ bpm, beatsPerBar }))
  }

  return { isPlaying: metronome.isOn, beat: metronome.beat, nowIndex, startMs, play, stop: stopMusic }
}
