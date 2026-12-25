// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { pressKey, releaseKey, setPedal, setSustain } from '../playing/engine'
import { startMetronome } from '../playing/metronome'
import { createPlayer, eventsInRow } from '../playing/player'

const synth = vi.hoisted(() => ({ noteOn: vi.fn(), noteOff: vi.fn(), wake: vi.fn(), click: vi.fn(), chime: vi.fn() }))
vi.mock('@/core/audio/synth', () => ({ createSynth: () => synth }))

beforeEach(() => {
  vi.useFakeTimers()
  vi.clearAllMocks()
})
afterEach(() => {
  vi.useRealTimers()
})

const tap = (midi: number) => {
  pressKey(midi, { source: 'hardware' })
  releaseKey(midi)
}

describe('pedal', () => {
  it('lets released notes ring until it comes up', () => {
    setPedal(true)
    tap(60)
    expect(synth.noteOff).not.toHaveBeenCalled()
    setPedal(false)
    expect(synth.noteOff.mock.calls.map(([midi]: unknown[]) => midi)).toEqual([60])
  })

  it('leaves notes ringing while the sustain switch is on', () => {
    setSustain(true)
    setPedal(true)
    tap(60)
    setPedal(false)
    expect(synth.noteOff).not.toHaveBeenCalled()
    setSustain(false)
    expect(synth.noteOff).toHaveBeenCalledTimes(1)
  })
})

describe('createPlayer', () => {
  const chord = (...midis: number[]) => ({ midis, atMs: 0, lengthMs: 100, velocity: 0.7 })

  it('plays in order and reports the end once', () => {
    const start = vi.fn()
    const onStop = vi.fn()
    const player = createPlayer({ start, stop: () => {} })
    player.play([chord(60), { ...chord(64), atMs: 100 }], { onStop })
    vi.advanceTimersByTime(150)
    expect(start.mock.calls.map(([midis]: unknown[]) => midis)).toEqual([[60], [64]])
    vi.runAllTimers()
    player.stop()
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it('silences the first piece when a second one starts', () => {
    const stop = vi.fn()
    const onStop = vi.fn()
    const player = createPlayer({ start: () => {}, stop })
    player.play([chord(60, 64)], { onStop })
    vi.advanceTimersByTime(10)
    player.play([chord(67)])
    expect(stop).toHaveBeenCalledWith([60, 64])
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it('gives each note its own length', () => {
    expect(eventsInRow([[], [], []], [100, 200, 300]).map(({ atMs }) => atMs)).toEqual([0, 100, 300])
  })
})

describe('startMetronome', () => {
  it('clicks on every beat with an accent on the first, until stopped', () => {
    const onBeat = vi.fn()
    const metronome = startMetronome({ bpm: 120, beatsPerBar: 3 }, onBeat)
    vi.advanceTimersByTime(400 + 3 * 500 + 10)
    expect(onBeat.mock.calls.map(([beat]: unknown[]) => beat)).toEqual([0, 1, 2, 3])
    expect(synth.click.mock.calls.map(([, isAccent]: unknown[]) => isAccent)).toEqual([true, false, false, true])
    metronome.stop()
    vi.advanceTimersByTime(5000)
    expect(onBeat).toHaveBeenCalledTimes(4)
  })
})
