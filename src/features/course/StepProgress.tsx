import { useTranslate } from '@/core/i18n/locale'
import { Button } from '@/ui'
import { lessonNumberText, stepCountText } from './courseText'
import type { Lesson } from './types'

interface StepProgressProps {
  readonly lesson: Lesson
  readonly lessonNumber: number
  readonly stepNumber: number
  readonly onOpen: (stepId: string) => void
}

/** Where you are in the lesson. Each bar opens its step. */
export const StepProgress = ({ lesson, lessonNumber, stepNumber, onOpen }: StepProgressProps) => {
  const t = useTranslate()

  const total = lesson.steps.length

  return (
    <div>
      <p className="flex items-center gap-2 text-sm">
        <span className="shrink-0 rounded-md border border-felt/25 bg-felt/15 px-2 py-0.5 font-mono text-xs font-semibold text-felt-soft">
          {t(lessonNumberText(lessonNumber))}
        </span>
        <span className="truncate font-medium text-muted">{t(lesson.title)}</span>
        <span className="ml-auto shrink-0 font-mono text-xs text-muted">{t(stepCountText(stepNumber, total))}</span>
      </p>
      <div className="flex gap-1.5">
        {lesson.steps.map((step, i) => (
          <Button
            key={step.id}
            variant="bare"
            aria-label={t(stepCountText(i + 1, total))}
            aria-current={i + 1 === stepNumber ? 'step' : undefined}
            className="group flex-1 py-2"
            onClick={() => onOpen(step.id)}
          >
            <span
              className={`block h-1.5 rounded-full transition ${i < stepNumber ? 'bg-felt' : 'bg-raised-more group-hover:bg-muted/60'}`}
            />
          </Button>
        ))}
      </div>
    </div>
  )
}
