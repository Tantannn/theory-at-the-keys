import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { useStore } from '@/core/state/store'
import { parseMusic } from '@/core/theory/musicText'
import { playMusic, stopMusic, type Instrument } from '@/features/instrument'
import { StepView } from '@/features/step'
import { Button, Card } from '@/ui'
import type { Drill } from './drills'
import { addAnswer, describeScore, scoresStore } from './practiceScores'

const NEXT_QUESTION: Text = { en: 'Next question', vi: 'Câu tiếp theo' }
const STREAK: Text = { en: 'In a row', vi: 'Chuỗi đúng' }
const SKIP: Text = { en: 'Skip', vi: 'Bỏ qua' }

interface DrillViewProps {
  readonly drill: Drill
  readonly instrument: Instrument
}

export const DrillView = ({ drill, instrument }: DrillViewProps) => {
  const t = useTranslate()
  const scores = useStore(scoresStore)

  const [round, setRound] = useState(() => ({ number: 1, question: drill.makeQuestion(instrument), isAnswered: false }))
  /** Right on the first try, one after another, since this drill was opened. */
  const [streak, setStreak] = useState(0)

  const askNext = () => {
    const question = drill.makeQuestion(instrument)
    stopMusic()
    setRound({ number: round.number + 1, question, isAnswered: false })
    if (question.kind === 'quiz' && question.ear !== undefined) playMusic(parseMusic(question.ear))
  }

  const handleSolved = (isFirstTry: boolean) => {
    setRound({ ...round, isAnswered: true })
    setStreak(isFirstTry ? streak + 1 : 0)
    scoresStore.update((current) => addAnswer(current, drill.id, isFirstTry))
  }

  return (
    <StepView
      key={round.number}
      step={round.question}
      header={
        <Card className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
          <span className="text-muted">{t(describeScore(scores, drill.id))}</span>
          <span>
            {t(STREAK)} <b className="font-mono text-good">{streak} 🔥</b>
          </span>
        </Card>
      }
      focusTitle={round.number > 1}
      onSolved={handleSolved}
      actions={
        <Button variant={round.isAnswered ? 'primary' : 'outline'} className="ml-auto" onClick={askNext}>
          {t(round.isAnswered ? NEXT_QUESTION : SKIP)} →
        </Button>
      }
    />
  )
}
