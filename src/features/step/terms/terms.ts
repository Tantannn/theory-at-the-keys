import { CHORD_TERMS } from './chordTerms'
import { NOTE_TERMS } from './noteTerms'
import { SHEET_TERMS } from './sheetTerms'

/** Words that lesson text can explain: `[fifth](fifth)`. A new term = one entry in one of these files. */
export const TERMS = { ...NOTE_TERMS, ...CHORD_TERMS, ...SHEET_TERMS }

export type TermId = keyof typeof TERMS
