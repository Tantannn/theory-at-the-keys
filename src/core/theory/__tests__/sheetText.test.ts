import { describe, expect, it } from 'vitest'
import { writeHands } from '../sheet/abcText'
import { parseSheet } from '../sheet/scoreText'

const IN_C = { beatsPerBar: 4, key: 'C', barsPerLine: 4 } as const
const abcOf = (right: string) => writeHands({ right: parseSheet(right), left: [] }, IN_C).split('\n').at(-1)

describe('parseSheet', () => {
  it('puts the note after a triplet exactly on the beat', () => {
    expect(parseSheet('C4:2 D4:t E4:t F4:t G4:2').at(-1)?.at).toBe(4)
  })

  it('reads rests, chords and signs', () => {
    const [rest, chord] = parseSheet('r:1 C4+E4:1sa')
    expect(rest?.chord).toEqual([])
    expect(chord).toMatchObject({ at: 1, isStaccato: true, isAccented: true })
    expect(chord?.chord.map(({ midi }) => midi)).toEqual([60, 64])
  })

  it('rejects typing mistakes', () => {
    expect(() => parseSheet('C4')).toThrow(SyntaxError)
  })
})

describe('writeHands', () => {
  it.each([
    ['C5:1.5 D5:0.5 E5:2', 'c3/2d1/2 e2 |]'],
    ['A4:t B4:t C5:t D5:2', '(3A1B1c1 d2 |]'],
    ['(C4:2s D4:2) G4:4-', '(.C2 D2) G4- |]'],
    ['8va[ G5:4 ] G5:4', 'G4 g4 |]'],
    ['C4:4^1 D4:4s^2', '!1!C4 .!2!D4 |]'],
  ])('writes %s', (text, abc) => {
    expect(abcOf(text)).toBe(abc)
  })

  it('joins two staves when there is a left hand', () => {
    expect(writeHands({ right: parseSheet('C5:8'), left: parseSheet('C3:8') }, IN_C)).toContain('%%score {R L}')
  })

  it('starts a new line of both hands together', () => {
    const hands = { right: parseSheet('C5:8 | D5:8'), left: parseSheet('C3:8 | D3:8') }
    expect(writeHands(hands, { ...IN_C, barsPerLine: 1 }).split('\n').slice(-4)).toEqual([
      '[V:R] c8 |',
      '[V:L] C,8 |',
      '[V:R] d8 |]',
      '[V:L] D,8 |]',
    ])
  })
})
