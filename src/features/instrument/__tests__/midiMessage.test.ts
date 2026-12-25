import { describe, expect, it } from 'vitest'
import { readMidiMessage } from '../midi/midiMessage'

describe('readMidiMessage', () => {
  it('reads presses on any channel', () => {
    expect(readMidiMessage(Uint8Array.of(0x93, 60, 127))).toEqual({ kind: 'down', midi: 60, velocity: 1 })
  })

  it('treats velocity 0 as a release', () => {
    expect(readMidiMessage(Uint8Array.of(0x90, 60, 0))).toEqual({ kind: 'up', midi: 60 })
    expect(readMidiMessage(Uint8Array.of(0x80, 60, 64))).toEqual({ kind: 'up', midi: 60 })
  })

  it('reads the right pedal', () => {
    expect(readMidiMessage(Uint8Array.of(0xb0, 64, 127))).toEqual({ kind: 'pedal', isDown: true })
    expect(readMidiMessage(Uint8Array.of(0xb2, 64, 0))).toEqual({ kind: 'pedal', isDown: false })
  })

  it('ignores other controls and clock messages', () => {
    expect(readMidiMessage(Uint8Array.of(0xb0, 1, 127))).toBeNull()
    expect(readMidiMessage(Uint8Array.of(0xf8))).toBeNull()
  })
})
