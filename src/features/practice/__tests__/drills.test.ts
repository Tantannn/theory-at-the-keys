import { describe, expect, it } from 'vitest'
import { parseMusic } from '@/core/theory/musicText'
import { parseRhythm } from '@/core/theory/rhythm'
import { PIANO_KEYS } from '@/features/instrument'
import { DRILLS } from '../drills'

const keysOnScreen = new Set(PIANO_KEYS.map(({ midi }) => midi))

describe.each(DRILLS)('$title', ({ makeQuestion }) => {
  it('always makes a playable question with its answer among the choices', () => {
    Array.from({ length: 300 }, makeQuestion).forEach((question) => {
      if (question.kind === 'tap') {
        const bars = question.rhythm.split(' | ').map((bar) => parseRhythm(bar).reduce((sum, { eighths }) => sum + eighths, 0))
        expect(bars).toEqual([question.beatsPerBar * 2, question.beatsPerBar * 2])
        return
      }
      const text = question.kind === 'play' ? question.want : (question.ear ?? '')
      expect(parseMusic(text).flat().every(({ midi }) => keysOnScreen.has(midi))).toBe(true)
      if (question.kind === 'quiz') expect(question.fixedOrder).toContain(question.answer)
    })
  })
})

describe('Build a scale', () => {
  it('asks for minor scales as well as major ones', () => {
    const drill = DRILLS.find(({ id }) => id === 'scale')
    const titles = Array.from({ length: 300 }, () => JSON.stringify(drill?.makeQuestion().title))
    expect(titles.some((title) => title.includes('minor'))).toBe(true)
    expect(titles.some((title) => title.includes('major'))).toBe(true)
  })
})
