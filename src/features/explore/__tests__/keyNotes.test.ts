import { describe, expect, it } from 'vitest'
import type { MusicKey } from '@/core/theory/scales'
import { homeChordNotesOf, scaleNotesOf } from '../keyNotes'

const KEYS: readonly MusicKey[] = (['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'] as const).flatMap(
  (root): MusicKey[] => [
    { root, mode: 'major' },
    { root, mode: 'minor' },
  ],
)

describe('the notes shown for a key', () => {
  it.each(KEYS)('$root $mode: the home chord uses only keys of the scale on show', (key) => {
    const shown = scaleNotesOf(key).map(({ midi }) => midi)
    expect(shown).toEqual(expect.arrayContaining(homeChordNotesOf(key).map(({ midi }) => midi)))
  })
})
