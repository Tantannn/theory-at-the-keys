import type { Text } from '@/core/i18n/text'
import type { NoteName } from '@/core/theory/pitch'

export interface Term {
  readonly name: Text
  readonly help: Text
  /** An example drawn on piano keys, in lesson notation: 'C4 G4'. Left out when keys would not explain it. */
  readonly keys?: string
  /** Drawn in rose: the note the example starts from or rests on. */
  readonly home?: NoteName
}
