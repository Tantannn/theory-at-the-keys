import { createPluck } from './pluck'

const PARTIALS = [0, 1, 0.45, 0.22, 0.14, 0.07, 0.05, 0.02, 0.015]
const DETUNE_CENTS = [-2, 2]
const MASTER_GAIN = 0.5
const LONGEST_NOTE_SECONDS = 9
const RELEASE_SECONDS = 0.6
const CLICK_SECONDS = 0.05
/** Gap between strings when a guitar chord is strummed. */
const STRUM_SECONDS = 0.018

export type Timbre = 'piano' | 'guitar'

interface NoteOptions {
  readonly pitch: number
  readonly timbre: Timbre
  readonly velocity?: number
  /** Place in the chord, lowest first. */
  readonly order?: number
}

interface Voice {
  readonly envelope: GainNode
  readonly sources: readonly AudioScheduledSourceNode[]
}

interface AudioGraph {
  readonly context: AudioContext
  readonly output: GainNode
  readonly wave: PeriodicWave
}

export interface Synth {
  /** `id` names the voice for `noteOff`; `pitch` is what sounds. */
  readonly noteOn: (id: number, options: NoteOptions) => void
  readonly noteOff: (id: number) => void
  /** Call from a tap or key press: browsers only allow sound after one. */
  readonly wake: () => void
  /** Metronome click, placed on the audio clock. */
  readonly click: (inMs: number, isAccent: boolean) => void
  /** Two rising bell tones: that was right. */
  readonly chime: () => void
}

const createGraph = (): AudioGraph => {
  const context = new AudioContext()
  const output = context.createGain()
  output.gain.value = MASTER_GAIN
  output.connect(context.createDynamicsCompressor()).connect(context.destination)
  return { context, output, wave: context.createPeriodicWave(new Float32Array(PARTIALS.length), new Float32Array(PARTIALS)) }
}

const startPiano = ({ context, output, wave }: AudioGraph, pitch: number, frequency: number, velocity: number): Voice => {
  const now = context.currentTime
  const filter = context.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(Math.min(frequency * 9, 9000), now)
  filter.frequency.exponentialRampToValueAtTime(frequency * 2.5, now + 1.4)

  // Low strings ring longer than high ones.
  const envelope = context.createGain()
  envelope.gain.setValueAtTime(0, now)
  envelope.gain.linearRampToValueAtTime(velocity * 0.4, now + 0.006)
  envelope.gain.setTargetAtTime(0, now + 0.01, 1.5 * 2 ** ((60 - pitch) / 24))
  filter.connect(envelope).connect(output)

  const sources = DETUNE_CENTS.map((cents) => {
    const oscillator = context.createOscillator()
    oscillator.setPeriodicWave(wave)
    oscillator.frequency.value = frequency
    oscillator.detune.value = cents
    oscillator.connect(filter)
    oscillator.start(now)
    oscillator.stop(now + LONGEST_NOTE_SECONDS)
    return oscillator
  })
  return { envelope, sources }
}

const startGuitar = ({ context, output }: AudioGraph, frequency: number, velocity: number, delay: number): Voice => {
  const envelope = context.createGain()
  envelope.gain.value = velocity * 0.6
  const pluck = createPluck(context, frequency)
  pluck.connect(envelope).connect(output)
  pluck.start(context.currentTime + delay)
  return { envelope, sources: [pluck] }
}

interface Beep {
  readonly hertz: number
  readonly loudness: number
  readonly inSeconds: number
  readonly seconds: number
}

/** Starts a moment late, so it does not cover the note that gave the answer. Far above the music. */
const CHIME: readonly Beep[] = [
  { hertz: 1568, loudness: 0.16, inSeconds: 0.2, seconds: 0.35 },
  { hertz: 2093, loudness: 0.16, inSeconds: 0.31, seconds: 0.6 },
]

/** A short pure tone that fades by itself. */
const beep = ({ context, output }: AudioGraph, { hertz, loudness, inSeconds, seconds }: Beep) => {
  const at = context.currentTime + inSeconds
  const envelope = context.createGain()
  envelope.gain.setValueAtTime(loudness, at)
  envelope.gain.exponentialRampToValueAtTime(0.001, at + seconds)
  const oscillator = context.createOscillator()
  oscillator.frequency.value = hertz
  oscillator.connect(envelope).connect(output)
  oscillator.start(at)
  oscillator.stop(at + seconds)
}

export const createSynth = (): Synth => {
  const voices = new Map<number, Voice>()
  let graph: AudioGraph | null = null

  /** Browsers only allow sound after a user gesture, so the graph is built on the first note. */
  const openGraph = () => {
    graph ??= createGraph()
    // iPhones say 'interrupted' after a call or a locked screen. If waking fails, the next note tries again.
    if (graph.context.state !== 'running') graph.context.resume().catch(() => {})
    return graph
  }

  const noteOff = (id: number) => {
    const voice = voices.get(id)
    if (!voice || !graph) return
    voices.delete(id)
    const now = graph.context.currentTime
    voice.envelope.gain.cancelScheduledValues(now)
    voice.envelope.gain.setTargetAtTime(0, now, 0.07)
    voice.sources.forEach((source) => source.stop(now + RELEASE_SECONDS))
  }

  const noteOn = (id: number, { pitch, timbre, velocity = 0.7, order = 0 }: NoteOptions) => {
    noteOff(id)
    const frequency = 440 * 2 ** ((pitch - 69) / 12)
    const voice =
      timbre === 'guitar'
        ? startGuitar(openGraph(), frequency, velocity, order * STRUM_SECONDS)
        : startPiano(openGraph(), pitch, frequency, velocity)
    voices.set(id, voice)
  }

  const click = (inMs: number, isAccent: boolean) => {
    const accent = isAccent ? { hertz: 1600, loudness: 0.6 } : { hertz: 1100, loudness: 0.35 }
    beep(openGraph(), { ...accent, inSeconds: inMs / 1000, seconds: CLICK_SECONDS })
  }

  const chime = () => CHIME.forEach((tone) => beep(openGraph(), tone))

  return { noteOn, noteOff, wake: openGraph, click, chime }
}
