import { letterAt, type Letter } from '@/core/theory/pitch'

export type Clef = 'treble' | 'bass'

export const LINE_GAP = 12
export const BOTTOM_LINE_Y = 104

/** Note positions (letter steps above C0) of the bottom line: E4 and G2. */
const BOTTOM_LINE: Record<Clef, number> = { treble: 30, bass: 18 }
/** Where each sharp and flat is written on a treble staff, in order. */
const SHARP_POSITIONS = [38, 35, 39, 36, 33, 37, 34]
const FLAT_POSITIONS = [34, 37, 33, 36, 32, 35, 31]
const BASS_SHIFT = -14

export const yOf = (position: number, clef: Clef) => BOTTOM_LINE_Y - (position - BOTTOM_LINE[clef]) * (LINE_GAP / 2)

export const signaturePositions = (signature: number, clef: Clef) =>
  (signature > 0 ? SHARP_POSITIONS : FLAT_POSITIONS)
    .slice(0, Math.abs(signature))
    .map((position) => (clef === 'treble' ? position : position + BASS_SHIFT))

/** The accidental a letter already has from the key signature. */
export const accidentalInSignature = (letter: Letter, signature: number) =>
  signaturePositions(signature, 'treble').some((position) => letterAt(position) === letter) ? Math.sign(signature) : 0

/** Short extra lines for notes above or below the staff. */
export const ledgerPositions = (position: number, clef: Clef) => {
  const below = BOTTOM_LINE[clef] - 2
  const above = BOTTOM_LINE[clef] + 10
  const count = Math.max(0, Math.floor((below - position) / 2) + 1, Math.floor((position - above) / 2) + 1)
  return Array.from({ length: count }, (_, i) => (position <= below ? below - i * 2 : above + i * 2))
}
