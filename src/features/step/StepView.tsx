import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { playChime } from '@/features/instrument'
import { Card } from '@/ui'
import { StepPictureView } from './StepPictureView'
import { RhythmTask } from './rhythm/RhythmTask'
import { TapTask } from './rhythm/tap/TapTask'
import { ScoreTask } from './score/ScoreTask'
import { LearnTask } from './tasks/LearnTask'
import { PlayTask } from './tasks/PlayTask'
import { QuizTask } from './tasks/QuizTask'
import { MarkedText } from './terms/MarkedText'
import type { Step } from './types'

interface SolvableStep {
  readonly step: Step
  readonly onSolved: (isClean: boolean) => void
}

interface StepTaskProps extends SolvableStep {
  readonly nowIndex: number | null
  readonly onNow: (index: number | null) => void
}

const StepTask = ({ step, onSolved, nowIndex, onNow }: StepTaskProps) => {
  switch (step.kind) {
    case 'learn':
      return <LearnTask step={step} nowIndex={nowIndex} onNow={onNow} />
    case 'rhythm':
      return <RhythmTask step={step} />
    case 'score':
      return <ScoreTask step={step} />
    case 'tap':
      return <TapTask step={step} onSolved={onSolved} />
    case 'play':
      return <PlayTask step={step} onSolved={onSolved} />
    case 'quiz':
      return <QuizTask step={step} onSolved={onSolved} />
  }
}

interface StepViewProps extends SolvableStep {
  /** Above the card: where you are, or your score. */
  readonly header: ReactNode
  /** Move focus to the title, after the person asked for this step. */
  readonly focusTitle: boolean
  readonly actions: ReactNode
}

/** One screen, one idea. Give it a `key` per step, so answers reset. */
export const StepView = ({ step, onSolved, header, focusTitle, actions }: StepViewProps) => {
  const t = useTranslate()

  const titleRef = useRef<HTMLHeadingElement>(null)

  /** Place in a learn step's music of what is sounding, so the picture and the keys light up together. */
  const [nowIndex, setNowIndex] = useState<number | null>(null)

  useEffect(() => {
    if (focusTitle) titleRef.current?.focus()
  }, [focusTitle])

  const celebrate = (isClean: boolean) => {
    playChime()
    onSolved(isClean)
  }

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-2 roomy:max-h-full">
      {header}
      <Card className="flex min-h-0 animate-rise flex-col">
        <div className="flex min-h-0 flex-col gap-3 p-4 sm:px-6 sm:pb-3 roomy:[scrollbar-gutter:stable] roomy:overflow-y-auto">
          <h2 ref={titleRef} tabIndex={-1} className="text-[clamp(22px,2.6vw,29px)] outline-none">
            <MarkedText text={t(step.title)} />
          </h2>
          {step.text && (
            <p className="max-w-[64ch] text-ink/85">
              <MarkedText text={t(step.text)} />
            </p>
          )}
          <StepPictureView step={step} nowIndex={nowIndex} />
          <StepTask step={step} onSolved={celebrate} nowIndex={nowIndex} onNow={setNowIndex} />
        </div>
        <div className="bottom-0 flex gap-2.5 rounded-b-2xl border-t border-line bg-panel px-4 py-2 sm:px-6 roomy:static [@media(height>=32rem)]:sticky">
          {actions}
        </div>
      </Card>
    </article>
  )
}
