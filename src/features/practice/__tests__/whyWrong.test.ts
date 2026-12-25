import { describe, expect, it } from 'vitest'
import { textIn } from '@/core/i18n/text'
import { makeNote } from '@/core/theory/pitch'
import { spellScale } from '@/core/theory/scales'
import { whyNotInChord, whyNotInScale, whyNotThisInterval, whyNotThisNote, whyNotThisNumber } from '../whyWrong'

const C_MINOR = spellScale({ root: 'C', mode: 'minor' })

describe('why an answer is wrong', () => {
  it('compares a scale note with the step the pattern needs', () => {
    expect(textIn('en', whyNotInScale('minor', C_MINOR, 64, 2))).toBe('It is 2 half steps above D. The pattern needs 1 half step above D here.')
    expect(textIn('en', whyNotInScale('minor', C_MINOR, 60, 2))).toContain('2 half steps below D')
    expect(textIn('en', whyNotInScale('minor', C_MINOR, 62, 0))).toContain('home note, C')
  })

  it.each(['major', 'minor'] as const)('asks for the real steps of every %s scale', (mode) => {
    const names = [...spellScale({ root: 'C', mode }), 'C' as const]
    const needed = names.slice(1).map((_, i) => /needs (\d)/.exec(textIn('en', whyNotInScale(mode, names, 60, i + 1)))?.[1])
    const midis = [...(mode === 'major' ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10]), 12]
    expect(needed).toEqual(midis.slice(1).map((midi, i) => String(midi - (midis[i] ?? 0))))
  })

  it('names a major third played in a minor chord, and the other way round', () => {
    expect(textIn('en', whyNotInChord({ root: 'C', quality: 'minor' }, 64))).toContain('major third, one half step too high')
    expect(textIn('en', whyNotInChord({ root: 'C', quality: 'major' }, 63))).toContain('minor third, one half step too low')
    expect(textIn('en', whyNotInChord({ root: 'C', quality: 'major' }, 62))).toContain('2 half steps above C')
  })

  it('says where a numbered chord starts', () => {
    const why = whyNotThisNumber({ en: 'C major', vi: 'C trưởng' }, 'vi', 6, { root: 'A', quality: 'minor' }, 62)
    expect(textIn('en', why)).toContain('vi starts on note 6 of C major, so it is A minor.')
  })

  it('counts from the line the clef marks', () => {
    expect(textIn('en', whyNotThisNote('treble', makeNote('C', 60), 62))).toContain('G line. Count every line and space: this note is 4 below')
    expect(textIn('en', whyNotThisNote('bass', makeNote('A', 57), 62))).toContain('F line. Count every line and space: this note is 2 above')
    expect(textIn('en', whyNotThisNote('treble', makeNote('C', 60), 61))).toContain('no ♯ or ♭')
  })

  it('says which way an interval is off', () => {
    expect(textIn('en', whyNotThisInterval({ size: 12, name: { en: 'Octave', vi: 'Quãng 8' } }, 7))).toContain('closer together')
  })
})
