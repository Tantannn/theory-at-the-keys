import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { marksForNotes, playEvents, stopMusic, useKeyMarks } from '@/features/instrument'
import { Button, Choice, Row } from '@/ui'
import { HAND_NAMES, TASK_TEXT } from '../tasks/taskText'
import type { ScoreStep } from '../types'
import { HANDS, isSoundingAt, readHands, scoreEvents, type HandChoice } from './scoreLogic'
import { ScoreSheet } from './ScoreSheet'

const DEFAULT_BPM = 72
const SLOW = 0.6

interface ScoreTaskProps {
  readonly step: ScoreStep
}

export const ScoreTask = ({ step }: ScoreTaskProps) => {
  const t = useTranslate()

  /** Eighth notes since the start; null = not playing. */
  const [now, setNow] = useState<number | null>(null)
  const [hand, setHand] = useState<HandChoice>('both')
  const [isSlow, setIsSlow] = useState(false)

  const { score, bpm = DEFAULT_BPM } = step
  const { right, left } = readHands(score)
  const notes = [...right, ...left]
  const playedNotes = { both: notes, right, left }[hand]
  const soundingNotes = playedNotes.flatMap((note) => (now !== null && isSoundingAt(note, now) ? note.chord : []))

  const play = () =>
    playEvents(scoreEvents(score, bpm * (isSlow ? SLOW : 1), hand), {
      onEvent: (i) => setNow(notes[i]?.at ?? null),
      onStop: () => setNow(null),
    })
  const chooseHand = (choice: HandChoice) => {
    stopMusic()
    setHand(choice)
  }
  const toggleSlow = () => {
    stopMusic()
    setIsSlow(!isSlow)
  }

  useKeyMarks(marksForNotes(soundingNotes, step.home), false)

  return (
    <div className="flex flex-col gap-3">
      <Row>
        <Button variant="primary" className="min-w-32" onClick={now === null ? play : stopMusic}>
          {now === null ? `▶ ${t(TASK_TEXT.hearIt)}` : `■ ${t(TASK_TEXT.stop)}`}
        </Button>
        <Button aria-pressed={isSlow} onClick={toggleSlow}>
          {t(TASK_TEXT.slow)}
        </Button>
        {left.length > 0 && (
          <Choice
            label={t(TASK_TEXT.hands)}
            labelStyle="hidden"
            value={hand}
            options={HANDS.map((value) => ({ value, name: t(HAND_NAMES[value]) }))}
            onChange={chooseHand}
          />
        )}
      </Row>
      <ScoreSheet score={score} now={now} />
    </div>
  )
}
