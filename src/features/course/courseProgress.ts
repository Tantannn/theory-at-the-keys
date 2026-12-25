import { z } from 'zod'
import { createPersistedStore } from '@/core/state/persistedStore'
import { isTask } from '@/features/step'
import type { Lesson } from './types'

const courseProgressSchema = z.object({
  lessonId: z.string(),
  stepId: z.string(),
  /** Lesson id → ids of the tasks solved in it. */
  solved: z.record(z.string(), z.array(z.string())),
})

export type CourseProgress = z.infer<typeof courseProgressSchema>

export const NEW_COURSE: CourseProgress = { lessonId: '', stepId: '', solved: {} }

export const courseStore = createPersistedStore('course', courseProgressSchema, NEW_COURSE, {
  // Each tab stays on its own step, but they share what is solved.
  mergeFromOtherTab: ({ lessonId, stepId }, { solved }) => ({ lessonId, stepId, solved }),
})

export const isSolved = ({ solved }: CourseProgress, lessonId: string, stepId: string) =>
  solved[lessonId]?.includes(stepId) ?? false

export const markSolved = (progress: CourseProgress, lessonId: string, stepId: string): CourseProgress => {
  if (isSolved(progress, lessonId, stepId)) return progress
  return { ...progress, solved: { ...progress.solved, [lessonId]: [...(progress.solved[lessonId] ?? []), stepId] } }
}

/** Counted from the lesson's current tasks, so adding or removing steps keeps totals right. */
export const countSolved = (progress: CourseProgress, lesson: Lesson) => {
  const tasks = lesson.steps.filter(isTask)
  return { solved: tasks.filter((task) => isSolved(progress, lesson.id, task.id)).length, total: tasks.length }
}
