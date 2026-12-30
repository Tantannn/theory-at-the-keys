import { describe, expect, it } from 'vitest'
import { captionFor, describeMistakes, judgeTaps } from '../tapLogic'

const NOTES = [1000, 1750, 2500, 2875, 3250]
const shifted = (ms: number) => NOTES.map((time) => time + ms)

describe('judgeTaps', () => {
  it('passes human timing', () => {
    expect(judgeTaps(NOTES, [1030, 1720, 2540, 2860, 3300]).isPassed).toBe(true)
  })

  it('forgives a constant delay, as from Bluetooth sound', () => {
    expect(judgeTaps(NOTES, shifted(115)).results).toEqual(NOTES.map(() => 'hit'))
  })

  it('names missed, extra, early and late taps', () => {
    expect(judgeTaps(NOTES, NOTES.slice(0, 4))).toMatchObject({ isPassed: false, extraTaps: 0 })
    expect(judgeTaps(NOTES, NOTES.slice(0, 4)).results.at(-1)).toBe('missed')
    expect(judgeTaps(NOTES, [...NOTES, 2100])).toMatchObject({ isPassed: false, extraTaps: 1 })
    expect(judgeTaps(NOTES, [1000, 1610, 2500, 2875, 3390]).results).toEqual(['hit', 'early', 'hit', 'hit', 'late'])
  })

  it('fails silence and steady tapping that ignores the rhythm', () => {
    expect(judgeTaps(NOTES, []).isPassed).toBe(false)
    expect(judgeTaps(NOTES, [1000, 1750, 2500, 3250]).isPassed).toBe(false)
  })

  it('says how far off each tap was, and how many were right', () => {
    const judgement = judgeTaps(NOTES, [1000, 1610, 2500, 2875])
    expect(judgement.offsets).toEqual([0, -140, 0, 0, null])
    expect(judgement.offsets.map(captionFor)).toEqual(['0', '−140', '0', '0', '✗'])
    expect(describeMistakes(judgement)).toMatchObject({ en: '3 of 5 on time: 1 missed, 1 early. Try again.' })
  })

  it('calls a wild tap early, not missed, when notes are far apart', () => {
    expect(judgeTaps([1000, 1750, 2500], [1000, 1500, 2500]).results).toEqual(['hit', 'early', 'hit'])
  })

  it('keeps every tap for the review, without the steady delay', () => {
    const { taps } = judgeTaps([0, 1000, 2000], [50, 1050, 1500, 2050])
    expect(taps).toEqual([
      { ms: 0, result: 'hit' },
      { ms: 1000, result: 'hit' },
      { ms: 2000, result: 'hit' },
      { ms: 1450, result: 'extra' },
    ])
  })
})
