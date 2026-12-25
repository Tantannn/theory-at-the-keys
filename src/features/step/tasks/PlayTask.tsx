import { useRef, useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { parseMusic } from '@/core/theory/musicText'
import { nameOfPitch, prettyName } from '@/core/theory/pitch'
import { playMusic, useKeyMarks, useNoteInput } from '@/features/instrument'
import { Button } from '@/ui'
import type { PlayStep } from '../types'
import { Feedback, type FeedbackMessage } from './Feedback'
import {
  askHint,
  isComplete,
  isFound,
  isTooLow,
  marksForProgress,
  NEW_PROGRESS,
  playKey,
  readTask,
  type PlayProgress,
} from './playLogic'
import { TASK_TEXT, wrongNoteText } from './taskText'

interface PlayTaskProps {
  readonly step: PlayStep
  readonly onSolved: (isClean: boolean) => void
}

export const PlayTask = ({ step, onSolved }: PlayTaskProps) => {
  const t = useTranslate()

  // A chord on a real piano sends several notes before React re-renders; the ref always has the newest progress.
  const latest = useRef(NEW_PROGRESS)

  const [progress, setProgress] = useState(NEW_PROGRESS)

  const task = readTask(step.want, step.isRising)
  const isDone = isComplete(task, progress)
  const marks = marksForProgress(task, progress, step.home)
  const hint = task.anyOrder && task.notes.length > 1 ? TASK_TEXT.showNotes : TASK_TEXT.showNextNote

  const describe = (): FeedbackMessage | null => {
    if (isDone) return { tone: 'good', text: `${t(TASK_TEXT.right)} ${t(step.explain)}` }
    if (progress.wrongKey === null) return null
    const played = prettyName(nameOfPitch(progress.wrongKey, task.notes.map(({ name }) => name)))
    const why = isTooLow(task, progress) ? TASK_TEXT.goHigher : step.whyWrong?.(progress.wrongKey, progress.found.length)
    return { tone: 'bad', text: t(wrongNoteText(played, why)) }
  }

  const save = (next: PlayProgress) => {
    latest.current = next
    setProgress(next)
  }

  useKeyMarks(marks, task.anyOrder)
  useNoteInput((midi) => {
    const next = playKey(task, latest.current, midi)
    if (next === latest.current) return
    save(next)
    if (isComplete(task, next)) onSolved(next.isClean)
  })

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {task.notes.map((note, i) => (
          <span
            key={i}
            className={`grid h-14 min-w-14 place-items-center rounded-xl border font-mono text-lg font-bold ${
              isFound(progress, i) ? 'border-good/50 bg-good/20 text-good' : 'border-line bg-bg text-muted'
            }`}
          >
            {isFound(progress, i) ? prettyName(note.name) : '?'}
          </span>
        ))}
      </div>
      <Feedback message={describe()} />
      <div className="flex">
        {isDone ? (
          <Button onClick={() => playMusic(parseMusic(step.want))}>{t(TASK_TEXT.hearIt)}</Button>
        ) : (
          <Button onClick={() => save(askHint(task, latest.current))}>{t(hint)}</Button>
        )}
      </div>
    </div>
  )
}
