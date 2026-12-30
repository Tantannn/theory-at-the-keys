import { describe, expect, it } from 'vitest'
import { parsePedal, parseSheet } from '@/core/theory/sheet/scoreText'
import { linesOnSheet, pedalMarks } from '../sheetPlaces'

const hands = { right: parseSheet('C5:4 D5:4 | E5:8'), left: parseSheet('C3:8 | G3:8') }

describe('linesOnSheet', () => {
  it('counts places line by line, right hand first', () => {
    const lines = linesOnSheet(hands, 4, 1)
    expect(lines.map((line) => line.map(({ chord }) => chord[0]?.midi))).toEqual([
      [72, 74, 48],
      [76, 55],
    ])
  })
})

describe('pedalMarks', () => {
  it('draws a change as a notch', () => {
    const [first, second] = pedalMarks(linesOnSheet(hands, 4, 2), parsePedal('0-8 8-16'))
    expect(first).toMatchObject({ from: 0, lift: 2, isChangedAtStart: false, isChangedAtEnd: true })
    expect(second).toMatchObject({ from: 2, lift: null, isChangedAtStart: true, isChangedAtEnd: false })
  })

  it('splits a long pedal over two lines', () => {
    const marks = pedalMarks(linesOnSheet(hands, 4, 1), parsePedal('0-16'))
    expect(marks.map(({ from, lift }) => [from, lift])).toEqual([
      [0, null],
      [3, null],
    ])
  })
})
