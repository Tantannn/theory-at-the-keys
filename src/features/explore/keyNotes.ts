import { homeChordOf } from '@/core/theory/chords'
import { riseFrom } from '@/core/theory/pitch'
import { spellScale, type MusicKey } from '@/core/theory/scales'

const MIDDLE_C = 60

/** One octave of the scale, home note to home note. */
export const scaleNotesOf = (key: MusicKey) => riseFrom([...spellScale(key), key.root], MIDDLE_C)

/** The home chord on notes of that same octave, so it lights up only keys that already have a dot. */
export const homeChordNotesOf = (key: MusicKey) => riseFrom(homeChordOf(key).notes, MIDDLE_C)
