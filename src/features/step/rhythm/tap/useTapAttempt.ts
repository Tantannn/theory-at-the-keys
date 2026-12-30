import { useEffect, useRef, useState } from 'react'
import { eighthsPerBeatOf, type Meter, type RhythmNote } from '@/core/theory/rhythm'
import { beatLengthMs, stopMusic, useMetronome, useNoteInput } from '@/features/instrument'
import { judgeTaps, type TapJudgement } from './tapLogic'

const LAST_TAP_GRACE_MS = 250

interface TapAttemptInput {
  readonly notes: readonly RhythmNote[]
  readonly meter: Meter
  readonly bpm: number
  readonly onJudged: (judgement: TapJudgement) => void
}

/** One bar of count-in, then record taps from any key, fret or the pad until the rhythm ends. */
export const useTapAttempt = ({ notes, meter, bpm, onJudged }: TapAttemptInput) => {
  const metronome = useMetronome()
  const taps = useRef<number[]>([])
  const endTimer = useRef<number | undefined>(undefined)

  const [judgement, setJudgement] = useState<TapJudgement | null>(null)
  /** When the first note is due, on the `performance.now()` clock. */
  const [startMs, setStartMs] = useState<number | null>(null)

  const stop = () => {
    window.clearTimeout(endTimer.current)
    metronome.stop()
    setStartMs(null)
  }
  const start = () => {
    stop()
    stopMusic()
    setJudgement(null)
    taps.current = []
    const eighthMs = beatLengthMs(bpm) / eighthsPerBeatOf(meter)
    const rhythmStart = metronome.start({ bpm, ...meter }) + meter.beatsPerBar * beatLengthMs(bpm)
    setStartMs(rhythmStart)
    const length = notes.reduce((sum, { eighths }) => sum + eighths, 0) * eighthMs
    const noteTimes = notes.filter(({ isRest }) => !isRest).map(({ at }) => at * eighthMs)
    const finish = () => {
      metronome.stop()
      setStartMs(null)
      // Tapping along with the count-in is fine and doesn't count.
      const tapTimes = taps.current.map((time) => time - rhythmStart).filter((time) => time > -LAST_TAP_GRACE_MS)
      const result = judgeTaps(noteTimes, tapTimes)
      setJudgement(result)
      onJudged(result)
    }
    endTimer.current = window.setTimeout(finish, rhythmStart + length + LAST_TAP_GRACE_MS - performance.now())
  }

  useNoteInput(() => {
    taps.current.push(performance.now())
  })
  useEffect(() => () => window.clearTimeout(endTimer.current), [])

  /** Forget the result, for example when the speed changes. */
  const reset = () => {
    stop()
    setJudgement(null)
  }

  return {
    isRunning: metronome.isOn,
    beat: metronome.beat,
    isCountIn: metronome.isOn && (metronome.beat ?? 0) < meter.beatsPerBar,
    startMs,
    judgement,
    start,
    stop,
    reset,
  }
}
