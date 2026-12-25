import { describe, expect, it } from 'vitest'
import { placeAt, stopsFor } from '../sheetTimeline'

const box = (x: number, y: number, width = 10) => ({ x, y, width, height: 30 })
const STAFFS = [box(0, 50, 300), box(0, 150, 200)]
/** Two notes on the first line, one on the second. */
const STOPS = stopsFor([box(94, 40), box(194, 40), box(44, 140)], STAFFS, { timesMs: [0, 1000, 2000], endMs: 3000, leadMs: 500 })

describe('placeAt', () => {
  it('puts a press on its note, or between two notes by time', () => {
    expect(placeAt(STOPS, 0)).toMatchObject({ x: 100, y: 50 })
    expect(placeAt(STOPS, 250)).toMatchObject({ x: 125, y: 50 })
  })

  it('stays on the old line until the new line begins', () => {
    expect(placeAt(STOPS, 1500)).toMatchObject({ x: 250, y: 50 })
    expect(placeAt(STOPS, 2000)).toMatchObject({ x: 50, y: 150 })
  })

  it('shows presses before the first note, and keeps very late ones on the sheet', () => {
    expect(placeAt(STOPS, -250)).toMatchObject({ x: 83, y: 50 })
    expect(placeAt(STOPS, 3200)).toMatchObject({ x: 200, y: 150 })
  })
})
