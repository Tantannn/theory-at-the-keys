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

/** A lesson the other instrument skips leads to the next one both have, or the last one before it. */
const nearestLesson = (lessons: readonly Lesson[], course: readonly Lesson[], lessonId: string) => {
  const from = course.findIndex(({ id }) => id === lessonId)
  if (from === -1) return undefined
  const isIncluded = (lesson: Lesson) => lessons.includes(lesson)
  return course.slice(from).find(isIncluded) ?? course.slice(0, from).findLast(isIncluded)
}

/**
 * `lessons` are the ones for this instrument, `course` is all of them in order.
 * Unknown ids (first visit, or a removed step) fall back to the start of the lesson, then of the course.
 */
export const locate = (lessons: readonly Lesson[], course: readonly Lesson[], lessonId: string, stepId: string) => {
  const places = placesOf(lessons)
  const exact = places.findIndex(({ lesson, step }) => lesson.id === lessonId && step.id === stepId)
  const nearest = nearestLesson(lessons, course, lessonId)
  const lessonStart = Math.max(
    0,
    places.findIndex(({ lesson }) => lesson === nearest),
  )
  const index = exact === -1 ? lessonStart : exact
  return { here: itemAt(places, index), previous: places[index - 1], next: places[index + 1] }
}
