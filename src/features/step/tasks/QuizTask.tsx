import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { textIn, type Text } from '@/core/i18n/text'
import { shuffled } from '@/core/listUtils'
import { parseMusic } from '@/core/theory/musicText'
import { marksForNotes, playMusic, useKeyMarks } from '@/features/instrument'
import { Button } from '@/ui'
import type { QuizStep } from '../types'
import { Feedback, type FeedbackMessage } from './Feedback'
import { TASK_TEXT } from './taskText'

interface QuizTaskProps {
  readonly step: QuizStep
  readonly onSolved: (isClean: boolean) => void
}

export const QuizTask = ({ step, onSolved }: QuizTaskProps) => {
  const t = useTranslate()

  const [picked, setPicked] = useState<readonly Text[]>([])
  const [choices] = useState(() => step.fixedOrder ?? shuffled([step.answer, ...step.others]))

  const { answer, ear, explain } = step
  const isDone = picked.includes(answer)
  const earMusic = ear === undefined ? [] : parseMusic(ear)
  const marks = marksForNotes(isDone ? earMusic.flat() : [])
  useKeyMarks(marks)

  const pick = (choice: Text) => {
    if (isDone) return
    setPicked([...picked, choice])
    if (choice === answer) onSolved(picked.length === 0)
  }

  const lookOf = (choice: Text) => {
    if (!picked.includes(choice)) return ''
    return choice === answer ? 'border-good font-bold text-good' : 'border-bad text-bad line-through'
  }

  const describe = (): FeedbackMessage | null => {
    if (isDone) return { tone: 'good', text: `${t(TASK_TEXT.right)} ${t(explain)}` }
    const lastPick = picked.at(-1)
    if (lastPick === undefined) return null
    if (step.whyWrong) return { tone: 'bad', text: `${t(TASK_TEXT.notThatOne)} ${t(step.whyWrong(lastPick))}` }
    return { tone: 'bad', text: t(ear === undefined ? TASK_TEXT.tryAnother : TASK_TEXT.listenAgain) }
  }

  return (
    <div className="flex flex-col gap-4">
      {ear !== undefined && (
        <div className="flex">
          <Button variant="primary" onClick={() => playMusic(earMusic)}>
            {t(TASK_TEXT.hearIt)}
          </Button>
        </div>
      )}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-2.5">
        {choices.map((choice) => (
          <Button key={textIn('en', choice)} className={`text-left ${lookOf(choice)}`} onClick={() => pick(choice)}>
            {t(choice)}
          </Button>
        ))}
      </div>
      <Feedback message={describe()} />
    </div>
  )
}
