import { describe, expect, it } from 'vitest'
import { chordName, chordsFromRomans, chordsInKey, identifyChord } from '../chords'
import { formatChord, parseMusic } from '../musicText'
import { accidentalOf, letterOf, midiOf } from '../pitch'
import { CIRCLE_OF_FIFTHS, signatureOf, spellScale, type MusicKey } from '../scales'
import { voiceProgression } from '../voicing'

const ALL_KEYS: MusicKey[] = CIRCLE_OF_FIFTHS.flatMap(({ major, minor }): MusicKey[] => [
  { root: major, mode: 'major' },
  { root: minor, mode: 'minor' },
])

describe('scales', () => {
  it('spells F major with a flat and F sharp major with E sharp', () => {
    expect(spellScale({ root: 'F', mode: 'major' })).toEqual(['F', 'G', 'A', 'Bb', 'C', 'D', 'E'])
    expect(spellScale({ root: 'F#', mode: 'major' })).toEqual(['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'E#'])
  })

  it.each(ALL_KEYS)('$root $mode uses each letter once and matches its key signature', (key) => {
    const scale = spellScale(key)
    expect(new Set(scale.map(letterOf)).size).toBe(7)
    expect(scale.reduce((sum, name) => sum + accidentalOf(name), 0)).toBe(signatureOf(key))
  })
})

describe('chords', () => {
  it.each(ALL_KEYS)('$root $mode chords use only scale notes, except the raised note in minor V', (key) => {
    const scale = spellScale(key)
    const chords = chordsInKey(key).filter(({ roman }) => key.mode === 'major' || roman !== 'V')
    expect(chords.flatMap(({ notes }) => notes).filter((name) => !scale.includes(name))).toEqual([])
  })

  it('names chords and inversions', () => {
    expect(identifyChord([60, 64, 67])).toMatchObject({ root: 'C', quality: 'major', isInverted: false })
    expect(identifyChord([64, 67, 72])).toMatchObject({ root: 'C', quality: 'major', bass: 'E', isInverted: true })
    expect(chordName({ root: 'Bb', quality: 'minorSeventh' }).en).toBe('B♭ minor seventh')
    expect(identifyChord([60, 61, 62])).toBeNull()
  })
})

describe('music text', () => {
  it('puts C flat 5 and B4 on the same key but different staff lines', () => {
    expect(midiOf('Cb', 5)).toBe(midiOf('B', 4))
    const [cFlat, b] = parseMusic('Cb5 B4').flat()
    expect(cFlat!.position - b!.position).toBe(1)
  })

  it('round-trips and rejects typos', () => {
    expect(formatChord(parseMusic('B#3+E4+Gb4')[0]!)).toBe('B#3+E4+Gb4')
    expect(() => parseMusic('H4')).toThrow(SyntaxError)
  })
})

describe('voiceProgression', () => {
  it('keeps the right hand close: no voice jumps more than a fourth', () => {
    const chords = voiceProgression(chordsFromRomans({ root: 'C', mode: 'major' }, 'I V vi IV'))
    const hands = chords.map((chord) => chord.slice(-3).map((note) => note.midi))
    hands.slice(1).forEach((hand, i) => hand.forEach((midi, voice) => expect(Math.abs(midi - hands[i]![voice]!)).toBeLessThanOrEqual(5)))
  })
})
