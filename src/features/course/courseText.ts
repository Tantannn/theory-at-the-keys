import type { Text } from '@/core/i18n/text'

export const COURSE_TEXT = {
  lessons: { en: 'Lessons', vi: 'Các bài học' },
  progress: { en: 'Course progress', vi: 'Tiến độ khóa học' },
  tasksSolved: { en: 'tasks solved', vi: 'bài tập đã làm' },
  back: { en: 'Back', vi: 'Quay lại' },
  skip: { en: 'Skip', vi: 'Bỏ qua' },
  next: { en: 'Next', vi: 'Tiếp' },
  goToPractice: { en: 'Go to Practice', vi: 'Sang phần Luyện tập' },
} as const satisfies Record<string, Text>

export const solvedCountText = (solved: number, total: number): Text => ({
  en: `${solved}/${total} tasks`,
  vi: `${solved}/${total} bài tập`,
})

export const lessonNumberText = (number: number): Text => ({ en: `Lesson ${number}`, vi: `Bài ${number}` })

export const stepCountText = (step: number, total: number): Text => ({
  en: `step ${step} of ${total}`,
  vi: `bước ${step}/${total}`,
})
