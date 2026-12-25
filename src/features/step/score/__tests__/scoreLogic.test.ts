import { describe, expect, it } from 'vitest'
import { isSoundingAt, readHands, scoreEvents } from '../scoreLogic'

const BPM = 60
const eventsOf = (right: string, left?: string) =>
  scoreEvents({ right, beatsPerBar: 4, ...(left !== undefined && { left }) }, BPM)

describe('scoreEvents', () => {
  it('strikes a tied note once and holds it for both', () => {
    const [first, second] = eventsOf('G4:4- G4:4')
    expect(first).toMatchObject({ midis: [67], lengthMs: 4000 })
    expect(second).toMatchObject({ midis: [], atMs: 2000 })
  })

  it('shortens staccato without moving the next note', () => {
    const [first, second] = eventsOf('C4:2s D4:2')
    expect(first?.lengthMs).toBeLessThan(500)
    expect(second?.atMs).toBe(1000)
  })

  it('starts both hands together', () => {
    expect(eventsOf('C5:8', 'C3:8').map(({ atMs }) => atMs)).toEqual([0, 0])
  })

  it('lets notes ring until the pedal comes up', () => {
    const [first, second, third] = scoreEvents({ right: 'C4:2 E4:2s G4:4', beatsPerBar: 4, pedal: '0-4' }, BPM)
    expect(first).toMatchObject({ lengthMs: 2000, isPedalled: true })
    expect(second).toMatchObject({ lengthMs: 1000, isPedalled: true })
    expect(third).toMatchObject({ lengthMs: 2000, isPedalled: false })
  })

  it('mutes the other hand but keeps its place', () => {
    const events = scoreEvents({ right: 'C5:8', left: 'C3:8', beatsPerBar: 4 }, BPM, 'left')
    expect(events.map(({ midis }) => midis)).toEqual([[], [48]])
  })

  it('plays notes under 8va where they sound', () => {
    expect(eventsOf('8va[ G5:8 ]')[0]?.midis).toEqual([79])
  })
})

describe('isSoundingAt', () => {
  it('has one triplet note sounding at a time', () => {
    const { right } = readHands({ right: 'C4:2 D4:t E4:t F4:t G4:2', beatsPerBar: 4 })
    expect(right.map(({ at }) => right.filter((note) => isSoundingAt(note, at)).length)).toEqual([1, 1, 1, 1, 1])
  })
})
