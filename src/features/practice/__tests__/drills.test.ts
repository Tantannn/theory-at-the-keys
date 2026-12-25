import { describe, expect, it } from 'vitest'
import { parseMusic } from '@/core/theory/musicText'
import { parseRhythm } from '@/core/theory/rhythm'
import { PIANO_KEYS, type Instrument } from '@/features/instrument'
import { DRILLS } from '../drills'

const keysOnScreen = new Set(PIANO_KEYS.map(({ midi }) => midi))

describe.each(DRILLS)('$title', ({ makeQuestion }) => {
  it.each(['piano', 'guitar'] as const)('on the %s, always makes a playable question with its answer among the choices', (instrument) => {
    Array.from({ length: 300 }, () => makeQuestion(instrument)).forEach((question) => {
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

describe('Read a note', () => {
  it('asks for the bass clef on the piano only', () => {
    const drill = DRILLS.find(({ id }) => id === 'read')
    const clefsOn = (instrument: Instrument) =>
      new Set(Array.from({ length: 300 }, () => drill?.makeQuestion(instrument).picture).map((picture) => picture?.kind === 'staff' && picture.clef))
    expect(clefsOn('piano')).toEqual(new Set(['treble', 'bass']))
    expect(clefsOn('guitar')).toEqual(new Set(['treble']))
  })
})

describe('Build a scale', () => {
  it('asks for minor scales as well as major ones', () => {
    const drill = DRILLS.find(({ id }) => id === 'scale')
    const titles = Array.from({ length: 300 }, () => JSON.stringify(drill?.makeQuestion('piano').title))
    expect(titles.some((title) => title.includes('minor'))).toBe(true)
    expect(titles.some((title) => title.includes('major'))).toBe(true)
  })
})
