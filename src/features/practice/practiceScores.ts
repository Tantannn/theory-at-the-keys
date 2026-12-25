import { z } from 'zod'
import type { Text } from '@/core/i18n/text'
import { createPersistedStore } from '@/core/state/persistedStore'

const scoresSchema = z.record(z.string(), z.object({ firstTry: z.number(), answered: z.number() }))

export type PracticeScores = z.infer<typeof scoresSchema>

export const scoresStore = createPersistedStore('practice', scoresSchema, {})

export const addAnswer = (scores: PracticeScores, drillId: string, isFirstTry: boolean): PracticeScores => {
  const { firstTry, answered } = scores[drillId] ?? { firstTry: 0, answered: 0 }
  return { ...scores, [drillId]: { firstTry: firstTry + (isFirstTry ? 1 : 0), answered: answered + 1 } }
}

export const describeScore = (scores: PracticeScores, drillId: string): Text => {
  const score = scores[drillId]
  if (!score) return { en: 'No answers yet', vi: 'Chưa trả lời câu nào' }
  const { firstTry, answered } = score
  return { en: `${firstTry} of ${answered} right first time`, vi: `Đúng ngay lần đầu ${firstTry}/${answered} câu` }
}
