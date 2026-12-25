import { itemAt } from '@/core/listUtils'
import type { Step } from '@/features/step'
import type { Lesson } from './types'

export interface CoursePlace {
  readonly lesson: Lesson
  readonly step: Step
  readonly stepNumber: number
}

const placesOf = (lessons: readonly Lesson[]): CoursePlace[] =>
  lessons.flatMap((lesson) => lesson.steps.map((step, i) => ({ lesson, step, stepNumber: i + 1 })))

/** Unknown ids (first visit, or a removed step) fall back to the start of the lesson, then of the course. */
export const locate = (lessons: readonly Lesson[], lessonId: string, stepId: string) => {
  const places = placesOf(lessons)
  const exact = places.findIndex(({ lesson, step }) => lesson.id === lessonId && step.id === stepId)
  const lessonStart = Math.max(
    0,
    places.findIndex(({ lesson }) => lesson.id === lessonId),
  )
  const index = exact === -1 ? lessonStart : exact
  return { here: itemAt(places, index), previous: places[index - 1], next: places[index + 1] }
}
