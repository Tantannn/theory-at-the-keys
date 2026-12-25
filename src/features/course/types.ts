import type { Text } from '@/core/i18n/text'
import type { Instrument } from '@/features/instrument'
import type { Step } from '@/features/step'

/** A part of the course: beginner, intermediate and so on. */
export interface Stage {
  readonly title: Text
  readonly lessons: readonly Lesson[]
}

export interface Lesson {
  /** Saved progress points at this id: never reuse or rename one. */
  readonly id: string
  readonly title: Text
  /** Left out = for everyone. */
  readonly instrument?: Instrument
  readonly steps: readonly Step[]
}
