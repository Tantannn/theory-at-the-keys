import { useEffect, useRef, useState } from 'react'
import { startMetronome, type MetronomeOptions, type RunningMetronome } from './playing/metronome'

/** One metronome per component; it stops when the component goes away. */
export const useMetronome = () => {
  const running = useRef<RunningMetronome | null>(null)

  const [isOn, setIsOn] = useState(false)
  /** Beats since the start; null before the first click. */
  const [beat, setBeat] = useState<number | null>(null)

  const stop = () => {
    running.current?.stop()
    running.current = null
    setIsOn(false)
    setBeat(null)
  }
  /** Returns when beat 0 sounds, on the `performance.now()` clock. */
  const start = (options: MetronomeOptions) => {
    running.current?.stop()
    const metronome = startMetronome(options, setBeat)
    running.current = metronome
    setIsOn(true)
    setBeat(null)
    return metronome.startMs
  }

  useEffect(() => () => running.current?.stop(), [])

  return { isOn, beat, start, stop }
}
