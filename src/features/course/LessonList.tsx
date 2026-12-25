import { useTranslate } from '@/core/i18n/locale'
import { Button } from '@/ui'
import { countSolved, type CourseProgress } from './courseProgress'
import { COURSE_TEXT, solvedCountText } from './courseText'
import type { Lesson } from './types'

interface LessonListProps {
  readonly lessons: readonly Lesson[]
  readonly currentId: string
  readonly progress: CourseProgress
  readonly onOpen: (lessonId: string) => void
}

const badgeLook = (isDone: boolean, isCurrent: boolean) => {
  if (isDone) return 'bg-good/15 text-good'
  return isCurrent ? 'text-felt-soft' : 'text-muted'
}

/** A sidebar on wide screens, a dropdown on narrow ones. */
export const LessonList = ({ lessons, currentId, progress, onOpen }: LessonListProps) => {
  const t = useTranslate()

  const rows = lessons.map((lesson, i) => ({ lesson, number: i + 1, ...countSolved(progress, lesson) }))
  const solvedTasks = rows.reduce((sum, { solved }) => sum + solved, 0)
  const allTasks = rows.reduce((sum, { total }) => sum + total, 0)

  return (
    <nav
      aria-label={t(COURSE_TEXT.lessons)}
      className="shrink-0 px-3 pt-3 roomy:flex roomy:w-64 roomy:flex-col roomy:border-r roomy:border-line roomy:bg-panel/75 roomy:p-0 roomy:lg:w-[300px]"
    >
      <select
        aria-label={t(COURSE_TEXT.lessons)}
        value={currentId}
        className="w-full rounded-xl border border-line bg-raised px-3 py-2.5 font-semibold roomy:hidden"
        onChange={(event) => onOpen(event.target.value)}
      >
        {rows.map(({ lesson, number, solved, total }) => (
          <option key={lesson.id} value={lesson.id}>
            {number}. {t(lesson.title)} ({solved}/{total})
          </option>
        ))}
      </select>
      <div className="hidden border-b border-line p-4 roomy:block">
        <p className="mb-2 flex justify-between gap-2 text-sm font-semibold">
          {t(COURSE_TEXT.progress)}
          <span className="font-mono text-good">{t(solvedCountText(solvedTasks, allTasks))}</span>
        </p>
        <progress
          aria-label={t(COURSE_TEXT.progress)}
          value={solvedTasks}
          max={allTasks}
          className="block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-bg [&::-moz-progress-bar]:bg-good [&::-webkit-progress-bar]:bg-bg [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-linear-to-r [&::-webkit-progress-value]:from-good [&::-webkit-progress-value]:to-tone"
        />
      </div>
      <ol className="hidden min-h-0 flex-1 [scrollbar-gutter:stable] flex-col gap-0.5 overflow-y-auto p-2 roomy:flex">
        {rows.map(({ lesson, number, solved, total }) => {
          const isCurrent = lesson.id === currentId
          return (
            <li key={lesson.id}>
              <Button
                variant="bare"
                aria-current={isCurrent}
                className="relative grid w-full grid-cols-[1.5rem_1fr_auto] items-center gap-2 rounded-xl border border-transparent px-2.5 py-2 text-left text-sm leading-snug font-medium transition hover:bg-raised/70 aria-[current=true]:border-felt/30 aria-[current=true]:bg-felt/12 aria-[current=true]:font-semibold"
                onClick={() => onOpen(lesson.id)}
              >
                {isCurrent && <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-felt" />}
                <span className={`text-right font-mono text-xs ${isCurrent ? 'text-felt' : 'text-muted'}`}>{number}</span>
                <span>{t(lesson.title)}</span>
                <span className={`rounded-md px-1.5 py-0.5 font-mono text-xs ${badgeLook(solved === total, isCurrent)}`}>
                  {solved}/{total}
                  <span className="sr-only"> {t(COURSE_TEXT.tasksSolved)}</span>
                </span>
              </Button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
