import { useEffect, useRef } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { textIn } from '@/core/i18n/text'
import { Button } from '@/ui'
import { BackupControl } from './BackupControl'
import { countSolved, type CourseProgress } from './courseProgress'
import { COURSE_TEXT, solvedCountText } from './courseText'
import type { Stage } from './types'

interface LessonListProps {
  readonly stages: readonly Stage[]
  readonly currentId: string
  readonly progress: CourseProgress
  readonly onOpen: (lessonId: string) => void
}

const badgeLook = (isDone: boolean, isCurrent: boolean) => {
  if (isDone) return 'bg-good/15 text-good'
  return isCurrent ? 'text-felt-soft' : 'text-muted'
}

/** A sidebar on wide screens, a dropdown on narrow ones. */
export const LessonList = ({ stages, currentId, progress, onOpen }: LessonListProps) => {
  const t = useTranslate()

  const listRef = useRef<HTMLDivElement>(null)

  const lessons = stages.flatMap((stage) => stage.lessons)
  const parts = stages.map((stage) => ({
    title: stage.title,
    rows: stage.lessons.map((lesson) => ({ lesson, number: lessons.indexOf(lesson) + 1, ...countSolved(progress, lesson) })),
  }))
  const rows = parts.flatMap((part) => part.rows)
  const solvedTasks = rows.reduce((sum, { solved }) => sum + solved, 0)
  const allTasks = rows.reduce((sum, { total }) => sum + total, 0)

  // The list is longer than the screen: center the open lesson when it is out of view.
  useEffect(() => {
    const list = listRef.current
    const current = list?.querySelector('[aria-current=true]')
    if (!list || !current) return
    const view = list.getBoundingClientRect()
    const { top, bottom, height } = current.getBoundingClientRect()
    if (top < view.top || bottom > view.bottom) list.scrollTop += top - view.top - (view.height - height) / 2
  }, [currentId])

  return (
    <nav
      aria-label={t(COURSE_TEXT.lessons)}
      className="shrink-0 px-3 pt-3 roomy:flex roomy:w-64 roomy:flex-col roomy:border-r roomy:border-line roomy:bg-panel/75 roomy:p-0 roomy:lg:w-[300px]"
    >
      <div className="flex gap-2 roomy:hidden">
        <select
          aria-label={t(COURSE_TEXT.lessons)}
          value={currentId}
          className="min-w-0 flex-1 rounded-xl border border-line bg-raised px-3 py-2.5 font-semibold"
          onChange={(event) => onOpen(event.target.value)}
        >
          {parts.map((part) => (
            <optgroup key={textIn('en', part.title)} label={t(part.title)}>
                    {part.rows.map(({ lesson, number, solved, total }) => (
                      <option key={lesson.id} value={lesson.id}>
                        {number}. {t(lesson.title)} ({solved}/{total})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <BackupControl />
            </div>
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
            <div ref={listRef} className="hidden min-h-0 flex-1 [scrollbar-gutter:stable] overflow-y-auto p-2 roomy:block">
              {parts.map((part) => (
                <section key={textIn('en', part.title)}>
                  <h2 className="px-2.5 pt-3 pb-1 text-xs text-muted">{t(part.title)}</h2>
                  <ol className="flex flex-col gap-0.5">
              {part.rows.map(({ lesson, number, solved, total }) => {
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
          </section>
        ))}
      </div>
      <div className="hidden border-t border-line p-2 roomy:block">
        <BackupControl />
      </div>
    </nav>
  )
}
