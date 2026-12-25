import type { Text } from '@/core/i18n/text'
import type { Instrument } from '@/features/instrument'
import type { Step } from '@/features/step'

export interface Lesson {
  /** Saved progress points at this id: never reuse or rename one. */
  readonly id: string
  readonly title: Text
  /** Left out = for everyone. */
  readonly instrument?: Instrument
  readonly steps: readonly Step[]
}
