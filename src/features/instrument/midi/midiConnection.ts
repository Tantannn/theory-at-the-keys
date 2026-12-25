import { z } from 'zod'
import { createPersistedStore } from '@/core/state/persistedStore'
import { createStore } from '@/core/state/store'
import { pressKey, releaseKey } from '../playing/engine'
import { readMidiMessage } from './midiMessage'

export type MidiStatus =
  | { readonly kind: 'idle' | 'unsupported' | 'blocked' | 'noPiano' }
  | { readonly kind: 'connected'; readonly names: readonly string[] }

export const midiStatusStore = createStore<MidiStatus>({ kind: 'idle' })
/** Digital pianos make their own sound, so people can silence the app's copy. */
export const midiSoundStore = createPersistedStore('midi-sound', z.boolean(), true)

const handleMessage = ({ data }: MIDIMessageEvent) => {
  const message = data && readMidiMessage(data)
  if (!message) return
  if (message.kind === 'up') {
    releaseKey(message.midi)
    return
  }
  pressKey(message.midi, { source: 'hardware', velocity: message.velocity, isSilent: !midiSoundStore.get() })
}

const refreshInputs = (access: MIDIAccess) => {
  const inputs = [...access.inputs.values()].filter((input) => input.state === 'connected')
  inputs.forEach((input) => {
    input.onmidimessage = handleMessage
  })
  const names = inputs.map((input) => input.name ?? 'Piano')
  midiStatusStore.update(() => (names.length > 0 ? { kind: 'connected', names } : { kind: 'noPiano' }))
}

/** Lives as long as the page: a piano plugged in later is picked up by itself. */
export const connectMidi = async () => {
  if (!('requestMIDIAccess' in navigator)) {
    midiStatusStore.update(() => ({ kind: 'unsupported' }))
    return
  }
  try {
    const access = await navigator.requestMIDIAccess()
    access.onstatechange = () => refreshInputs(access)
    refreshInputs(access)
  } catch {
    midiStatusStore.update(() => ({ kind: 'blocked' }))
  }
}
