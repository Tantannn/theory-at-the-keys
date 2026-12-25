import { describe, expect, it } from 'vitest'
import { askHint, isComplete, isTooLow, marksForProgress, NEW_PROGRESS, playKey, readTask } from '../tasks/playLogic'

const playAll = (want: string, midis: readonly number[]) => {
  const task = readTask(want)
  const progress = midis.reduce((current, midi) => playKey(task, current, midi), NEW_PROGRESS)
  return { task, progress, isDone: isComplete(task, progress) }
}

describe('playKey', () => {
  it('accepts a chord in any order and any octave', () => {
    const { isDone, progress } = playAll('C4+E4+G4', [43, 72, 64])
    expect(isDone).toBe(true)
    expect(progress.isClean).toBe(true)
  })

  it('ignores a chord note played twice', () => {
    expect(playAll('C4+E4+G4', [60, 72]).progress).toMatchObject({ wrongKey: null, isClean: true })
  })

  it('needs a melody in order', () => {
    expect(playAll('C4 E4', [64]).progress).toMatchObject({ found: [], wrongKey: 64, isClean: false })
    expect(playAll('C4 E4', [60, 64]).isDone).toBe(true)
  })

  it('keeps progress after a mistake', () => {
    const { isDone, progress } = playAll('C4 E4', [60, 61, 64])
    expect(isDone).toBe(true)
    expect(progress.isClean).toBe(false)
  })
})

describe('a rising task', () => {
  const task = readTask('E4 G4 C5', true)
  const play = (midis: readonly number[]) => midis.reduce((current, midi) => playKey(task, current, midi), NEW_PROGRESS)

  it('refuses the right name below the last note, then takes it above', () => {
    const low = play([64, 67, 60])
    expect(low).toMatchObject({ wrongKey: 60, isClean: false })
    expect(isTooLow(task, low)).toBe(true)
    expect(isComplete(task, playKey(task, low, 72))).toBe(true)
  })

  it('works in any octave and starts over from the first note', () => {
    expect(isComplete(task, play([52, 55, 60]))).toBe(true)
    expect(isComplete(task, play([76, 79, 64, 67, 72]))).toBe(true)
  })

  it('starts over when the hint would be too low', () => {
    expect(askHint(task, play([76, 79])).found).toEqual([])
    expect(askHint(task, play([64, 67])).found).toHaveLength(2)
  })
})

describe('askHint', () => {
  it('marks only the next melody note and spoils a clean score', () => {
    const task = readTask('C4 E4')
    const progress = askHint(task, NEW_PROGRESS)
    expect([...marksForProgress(task, progress, 'C')]).toEqual([[60, { label: 'C', tone: 'home' }]])
    expect(progress.isClean).toBe(false)
  })
})
