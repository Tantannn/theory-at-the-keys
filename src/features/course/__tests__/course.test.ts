import { describe, expect, it } from 'vitest'
import { textIn, type Locale, type Text } from '@/core/i18n/text'
import { parseMusic } from '@/core/theory/musicText'
import { eighthsPerBeatOf, parseRhythm } from '@/core/theory/rhythm'
import { spellScale } from '@/core/theory/scales'
import { parsePedal, parseSheet } from '@/core/theory/sheet/scoreText'
import { GUITAR_RANGE, PIANO_KEYS } from '@/features/instrument'
import { parseMarkedText, stepFor, type Step } from '@/features/step'
import { locate } from '../courseNavigation'
import { countSolved, markSolved, NEW_COURSE } from '../courseProgress'
import { LESSONS, lessonsFor } from '../lessons/catalog'

const musicOf = (step: Step) => {
  switch (step.kind) {
    case 'learn':
      return step.music
    case 'play':
      return step.want
    case 'quiz':
      return step.ear
    case 'rhythm':
    case 'tap':
    case 'score':
      return undefined
  }
}
const barTotals = (rhythm: string) =>
  rhythm.split(' | ').map((bar) => parseRhythm(bar).reduce((sum, { eighths }) => sum + eighths, 0))
const scoreOf = (step: Step) => {
  if (step.kind === 'score') return step.score
  return step.picture?.kind === 'sheet' ? step.picture.score : undefined
}
const handsOf = (step: Step) => {
  const score = scoreOf(step)
  return score ? [score.right, ...(score.left === undefined ? [] : [score.left])] : []
}
const keysOnScreen = new Set(PIANO_KEYS.map(({ midi }) => midi))
const steps = LESSONS.flatMap(({ id, instrument, steps }) =>
  steps.map((step) => ({ name: `${id}/${step.id}`, step, isForPiano: instrument !== 'guitar' })),
)
const readMusic = (step: Step) => {
  const text = musicOf(step)
  return text === undefined ? [] : parseMusic(text)
}
const termIdsIn = (locale: Locale, text: Text) =>
  parseMarkedText(textIn(locale, text)).flatMap((part) => (typeof part === 'string' ? [] : [part.termId])).sort()
const sentencesOf = (step: Step) => [step.title, step.text, 'explain' in step ? step.explain : undefined].filter((text) => text !== undefined)

// These run for every lesson, so a new lesson file is checked without writing a test.
describe('lesson content', () => {
  it('has unique lesson and step ids', () => {
    expect(new Set(LESSONS.map(({ id }) => id)).size).toBe(LESSONS.length)
    expect(new Set(steps.map(({ name }) => name)).size).toBe(steps.length)
  })

  it.each(steps)('$name has music that fits the instrument', ({ step, isForPiano }) => {
    const music = readMusic(step)
    const guitarNotes = readMusic(stepFor('guitar', step)).flat()
    expect(guitarNotes.filter(({ midi }) => midi < GUITAR_RANGE.low - 12 || midi > GUITAR_RANGE.high)).toEqual([])
    if (isForPiano) expect(music.flat().filter(({ midi }) => !keysOnScreen.has(midi))).toEqual([])
    if (step.kind === 'learn' && Array.isArray(step.tempoMs)) expect(step.tempoMs).toHaveLength(music.length)
    if (step.kind === 'learn' && step.fingers) expect(step.fingers.split(' ')).toHaveLength(new Set(music.flat().map(({ midi }) => midi)).size)
    if (step.kind === 'quiz') expect(step.others).not.toContain(step.answer)
    if (step.kind === 'rhythm' || step.kind === 'tap') expect(barTotals(step.rhythm)).toEqual(barTotals(step.rhythm).map(() => step.beatsPerBar * eighthsPerBeatOf(step)))
  })
})

describe('marked words', () => {
  it.each(steps)('$name marks the same terms in both languages, never inside an answer', ({ step }) => {
    const sentences = [step, stepFor('guitar', step)].flatMap(sentencesOf)
    sentences.forEach((text) => expect(termIdsIn('vi', text)).toEqual(termIdsIn('en', text)))
    const choices = step.kind === 'quiz' ? [step.answer, ...step.others] : []
    expect(choices.flatMap((text) => termIdsIn('en', text))).toEqual([])
  })
})

describe('sheet music in lessons', () => {
  it.each(steps.filter(({ step }) => scoreOf(step)))('$name fills every bar, in its key, on the keys', ({ step }) => {
    const score = scoreOf(step)!
    const barEighths = score.beatsPerBar * 2
    const inKey = new Set(spellScale({ root: score.key ?? 'C', mode: 'major' }))
    const hands = handsOf(step)
    hands.flatMap((hand) => hand.split(' | ')).forEach((bar) => {
      expect(parseSheet(bar).reduce((sum, { eighths }) => sum + eighths, 0)).toBeCloseTo(barEighths)
    })
    expect(new Set(hands.map((hand) => hand.split(' | ').length)).size).toBe(1)
    const end = score.right.split(' | ').length * barEighths
    if (score.pedal) expect(parsePedal(score.pedal).at(-1)?.to).toBeLessThanOrEqual(end)
    const notes = hands.flatMap(parseSheet).flatMap(({ chord }) => chord)
    expect(notes.filter(({ midi, name }) => !inKey.has(name) || !keysOnScreen.has(midi))).toEqual([])
  })
})

describe('locate', () => {
  it('falls back when saved ids no longer exist', () => {
    expect(locate(LESSONS, LESSONS, '', '').here.lesson).toBe(LESSONS[0])
    expect(locate(LESSONS, LESSONS, 'triads', 'removed-step').here).toMatchObject({ lesson: { id: 'triads' }, stepNumber: 1 })
  })

  it('stays near a lesson the other instrument skips', () => {
    const onGuitar = (lessonId: string) => locate(lessonsFor('guitar'), LESSONS, lessonId, '').here.lesson.id
    expect(onGuitar('pedal')).toBe('interval-quality')
    expect(onGuitar('hand-position')).toBe('staff')
  })

  it('crosses from one lesson to the next', () => {
    const [first, second] = LESSONS
    expect(locate(LESSONS, LESSONS, first!.id, first!.steps.at(-1)!.id).next?.lesson).toBe(second)
  })
})

describe('progress', () => {
  it('counts each solved task once and ignores removed ones', () => {
    const lesson = LESSONS[0]!
    const task = lesson.steps.find((step) => step.kind !== 'learn')!
    const once = markSolved(NEW_COURSE, lesson.id, task.id)
    expect(markSolved(once, lesson.id, task.id)).toBe(once)
    expect(countSolved(markSolved(once, lesson.id, 'removed-step'), lesson).solved).toBe(1)
  })
})
