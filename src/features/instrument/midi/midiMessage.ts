export type MidiMessage =
  | { readonly kind: 'down'; readonly midi: number; readonly velocity: number }
  | { readonly kind: 'up'; readonly midi: number }
  | { readonly kind: 'pedal'; readonly isDown: boolean }

const NOTE_OFF = 0x80
const NOTE_ON = 0x90
const CONTROL_CHANGE = 0xb0
const RIGHT_PEDAL = 64
/** Pedals that sense half presses send 0 to 127. */
const PEDAL_DOWN_FROM = 64
const MAX_VELOCITY = 127

/** Many pianos send "note on with velocity 0" instead of note off. */
export const readMidiMessage = (data: Uint8Array): MidiMessage | null => {
  const [status = 0, midi = 0, velocity = 0] = data
  const command = status & 0xf0
  if (command === NOTE_ON && velocity > 0) return { kind: 'down', midi, velocity: velocity / MAX_VELOCITY }
  if (command === NOTE_ON || command === NOTE_OFF) return { kind: 'up', midi }
  if (command === CONTROL_CHANGE && midi === RIGHT_PEDAL) return { kind: 'pedal', isDown: velocity >= PEDAL_DOWN_FROM }
  return null
}
