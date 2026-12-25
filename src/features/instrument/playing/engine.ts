import { createSynth } from '@/core/audio/synth'
import { createStore } from '@/core/state/store'
import type { Chord } from '@/core/theory/musicText'
import { dockSettingsStore } from '../dockSettings'
import { placeTogether, soundingPitch, type FretPosition } from '../guitar/fretboard'
import { instrumentStore, type Instrument } from '../instrumentStore'
import { createPlayer, eventsInRow, type MusicEvent, type PlayListeners, type Tempo } from './player'

/** 'screen' = clicked or touched, 'hardware' = computer keys or a connected piano. */
export type NoteSource = 'screen' | 'hardware'
export type NoteListener = (midi: number, source: NoteSource) => void

interface PressOptions {
  readonly source: NoteSource
  readonly velocity?: number
  readonly isSilent?: boolean
  /** The exact fret, when one was tapped: a guitar has the same note in several places. */
  readonly at?: FretPosition
}

/** Written note → where the guitar plays it; null on the piano. */
export type Placements = ReadonlyMap<number, FretPosition | null>

const synth = createSynth()
const listeners = new Set<NoteListener>()
/** Released, but held by the sustain switch or the pedal. */
const ringing = new Set<number>()
/** The pedal of a connected piano. Not saved, unlike the switch. */
let isPedalDown = false

export const wakeSound = synth.wake
export const scheduleClick = synth.click
export const playChime = synth.chime

/** Notes the person is holding down. */
export const heldStore = createStore<ReadonlySet<number>>(new Set())
/** Notes of an example that is playing. */
export const demoStore = createStore<Placements>(new Map())
/** Frets tapped since the last example, so answers show where they were played. */
export const tapStore = createStore<ReadonlyMap<number, FretPosition>>(new Map())

const placeFor: Record<Instrument, (midis: readonly number[]) => Placements> = {
  piano: (midis) => new Map(midis.map((midi) => [midi, null])),
  guitar: (midis) => new Map(placeTogether(midis).map(({ midi, at }) => [midi, at])),
}

const sound = (placements: Placements, velocity?: number) => {
  const timbre = instrumentStore.get()
  ;[...placements].forEach(([midi, at], order) =>
    synth.noteOn(midi, { pitch: at ? soundingPitch(at) : midi, timbre, order, ...(velocity !== undefined && { velocity }) }),
  )
}

const player = createPlayer({
  start: (midis, velocity) => {
    const placements = placeFor[instrumentStore.get()](midis)
    sound(placements, velocity)
    demoStore.update((playing) => new Map([...playing, ...placements]))
  },
  stop: (midis) => {
    midis.forEach(synth.noteOff)
    demoStore.update((playing) => new Map([...playing].filter(([midi]) => !midis.includes(midi))))
  },
})

export const stopMusic = () => {
  player.stop()
  tapStore.update((taps) => (taps.size === 0 ? taps : new Map()))
}

export const playEvents = (events: readonly MusicEvent[], playListeners?: PlayListeners) => {
  stopMusic()
  player.play(events, playListeners)
}

export const playMusic = (music: readonly Chord[], tempo?: Tempo, playListeners?: PlayListeners) =>
  playEvents(eventsInRow(music, tempo), playListeners)

export const chooseInstrument = (instrument: Instrument) => {
  stopMusic()
  instrumentStore.update(() => instrument)
}

export const pressKey = (midi: number, { source, velocity, isSilent = false, at }: PressOptions) => {
  player.stop()
  ringing.delete(midi)
  if (at) tapStore.update((taps) => new Map([...taps, [midi, at]]))
  if (!isSilent) sound(at ? new Map([[midi, at]]) : placeFor[instrumentStore.get()]([midi]), velocity)
  heldStore.update((keys) => new Set([...keys, midi]))
  listeners.forEach((listener) => listener(midi, source))
}

const isSustaining = () => isPedalDown || dockSettingsStore.get().sustain

export const releaseKey = (midi: number) => {
  if (!heldStore.get().has(midi)) return
  if (isSustaining()) ringing.add(midi)
  else synth.noteOff(midi)
  heldStore.update((keys) => new Set([...keys].filter((key) => key !== midi)))
}

const dampRinging = () => {
  if (isSustaining()) return
  ringing.forEach(synth.noteOff)
  ringing.clear()
}

/** Like the right pedal: released notes ring until it goes up. */
export const setSustain = (sustain: boolean) => {
  dockSettingsStore.update((settings) => ({ ...settings, sustain }))
  dampRinging()
}

export const setPedal = (isDown: boolean) => {
  isPedalDown = isDown
  dampRinging()
}

const TAP_MS = 150

/** A short press, for tapping a rhythm. */
export const tapNote = (midi: number) => {
  pressKey(midi, { source: 'screen' })
  window.setTimeout(() => releaseKey(midi), TAP_MS)
}

export const releaseAllKeys = () => heldStore.get().forEach(releaseKey)

export const listenToNotes = (listener: NoteListener) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
