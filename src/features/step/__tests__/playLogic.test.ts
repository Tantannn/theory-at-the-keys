import { describe, expect, it } from 'vitest'
import { askHint, isComplete, marksForProgress, NEW_PROGRESS, playKey, readTask } from '../tasks/playLogic'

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

describe('askHint', () => {
  it('marks only the next melody note and spoils a clean score', () => {
    const task = readTask('C4 E4')
    const progress = askHint(NEW_PROGRESS)
    expect([...marksForProgress(task, progress, 'C')]).toEqual([[60, { label: 'C', tone: 'home' }]])
    expect(progress.isClean).toBe(false)
  })
})
