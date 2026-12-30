import type { Translated } from '../i18n/text'
import { itemAt } from '../listUtils'
import { mod12, nameOfPitch, pitchClassOf, prettyName, spellFrom, type NoteName } from './pitch'
import { spellScale, type Mode, type MusicKey } from './scales'

interface QualityShape {
  readonly halfSteps: readonly number[]
  readonly letterSteps: readonly number[]
  readonly label: Translated
  readonly suffix: string
}

/** A new chord type needs only a line here: spelling and chord naming both read this table. */
export const QUALITIES = {
  major: { halfSteps: [0, 4, 7], letterSteps: [0, 2, 4], label: { en: 'major', vi: 'trưởng' }, suffix: '' },
  minor: { halfSteps: [0, 3, 7], letterSteps: [0, 2, 4], label: { en: 'minor', vi: 'thứ' }, suffix: 'm' },
  diminished: { halfSteps: [0, 3, 6], letterSteps: [0, 2, 4], label: { en: 'diminished', vi: 'giảm' }, suffix: '°' },
  augmented: { halfSteps: [0, 4, 8], letterSteps: [0, 2, 4], label: { en: 'augmented', vi: 'tăng' }, suffix: '+' },
  seventh: { halfSteps: [0, 4, 7, 10], letterSteps: [0, 2, 4, 6], label: { en: 'seventh', vi: 'bảy' }, suffix: '7' },
  majorSeventh: { halfSteps: [0, 4, 7, 11], letterSteps: [0, 2, 4, 6], label: { en: 'major seventh', vi: 'trưởng bảy' }, suffix: 'maj7' },
  minorSeventh: { halfSteps: [0, 3, 7, 10], letterSteps: [0, 2, 4, 6], label: { en: 'minor seventh', vi: 'thứ bảy' }, suffix: 'm7' },
  halfDiminished: { halfSteps: [0, 3, 6, 10], letterSteps: [0, 2, 4, 6], label: { en: 'half-diminished seventh', vi: 'bán giảm bảy' }, suffix: 'm7♭5' },
  diminishedSeventh: { halfSteps: [0, 3, 6, 9], letterSteps: [0, 2, 4, 6], label: { en: 'diminished seventh', vi: 'giảm bảy' }, suffix: '°7' },
  suspendedFourth: { halfSteps: [0, 5, 7], letterSteps: [0, 3, 4], label: { en: 'suspended fourth', vi: 'sus4 (treo quãng 4)' }, suffix: 'sus4' },
  suspendedSecond: { halfSteps: [0, 2, 7], letterSteps: [0, 1, 4], label: { en: 'suspended second', vi: 'sus2 (treo quãng 2)' }, suffix: 'sus2' },
  addedNinth: { halfSteps: [0, 2, 4, 7], letterSteps: [0, 1, 2, 4], label: { en: 'added ninth', vi: 'thêm quãng 9 (add9)' }, suffix: 'add9' },
  augmentedSeventh: { halfSteps: [0, 4, 8, 10], letterSteps: [0, 2, 4, 6], label: { en: 'augmented seventh', vi: 'tăng bảy' }, suffix: '7♯5' },
  ninth: { halfSteps: [0, 2, 4, 7, 10], letterSteps: [0, 1, 2, 4, 6], label: { en: 'ninth', vi: 'chín' }, suffix: '9' },
  majorNinth: { halfSteps: [0, 2, 4, 7, 11], letterSteps: [0, 1, 2, 4, 6], label: { en: 'major ninth', vi: 'trưởng chín' }, suffix: 'maj9' },
  minorNinth: { halfSteps: [0, 2, 3, 7, 10], letterSteps: [0, 1, 2, 4, 6], label: { en: 'minor ninth', vi: 'thứ chín' }, suffix: 'm9' },
  seventhFlatNinth: { halfSteps: [0, 1, 4, 7, 10], letterSteps: [0, 1, 2, 4, 6], label: { en: 'seventh, flat ninth', vi: 'bảy, giáng chín' }, suffix: '7♭9' },
  seventhSharpNinth: { halfSteps: [0, 3, 4, 7, 10], letterSteps: [0, 1, 2, 4, 6], label: { en: 'seventh, sharp ninth', vi: 'bảy, thăng chín' }, suffix: '7♯9' },
  minorEleventh: { halfSteps: [0, 2, 3, 5, 7, 10], letterSteps: [0, 1, 2, 3, 4, 6], label: { en: 'minor eleventh', vi: 'thứ mười một' }, suffix: 'm11' },
  thirteenth: { halfSteps: [0, 2, 4, 7, 9, 10], letterSteps: [0, 1, 2, 4, 5, 6], label: { en: 'thirteenth', vi: 'mười ba' }, suffix: '13' },
} as const satisfies Record<string, QualityShape>

export type ChordQuality = keyof typeof QUALITIES

export interface NamedChord {
  readonly root: NoteName
  readonly quality: ChordQuality
}

export interface SpelledChord extends NamedChord {
  readonly notes: readonly NoteName[]
}

export interface KeyChord extends SpelledChord {
  readonly roman: string
}

const isQuality = (name: string): name is ChordQuality => name in QUALITIES
const ALL_QUALITIES = Object.keys(QUALITIES).filter(isQuality)

export const spellChord = ({ root, quality }: NamedChord): NoteName[] => {
  const { halfSteps, letterSteps }: QualityShape = QUALITIES[quality]
  return halfSteps.map((size, i) => spellFrom(root, itemAt(letterSteps, i), size))
}

/** The I or i chord. */
export const homeChordOf = ({ root, mode }: MusicKey): SpelledChord => ({
  root,
  quality: mode,
  notes: spellChord({ root, quality: mode }),
})

/** 'Am7' */
export const chordSymbol = ({ root, quality }: NamedChord) => prettyName(root) + QUALITIES[quality].suffix
/** 'A minor seventh' */
export const chordName = ({ root, quality }: NamedChord): Translated => {
  const { en, vi } = QUALITIES[quality].label
  return { en: `${prettyName(root)} ${en}`, vi: `${prettyName(root)} ${vi}` }
}

/** Minor keys show V as major, because composers raise the seventh note there. */
const CHORDS_BY_DEGREE: Record<Mode, readonly (readonly [roman: string, quality: ChordQuality])[]> = {
  major: [
    ['I', 'major'],
    ['ii', 'minor'],
    ['iii', 'minor'],
    ['IV', 'major'],
    ['V', 'major'],
    ['vi', 'minor'],
    ['vii°', 'diminished'],
  ],
  minor: [
    ['i', 'minor'],
    ['ii°', 'diminished'],
    ['III', 'major'],
    ['iv', 'minor'],
    ['V', 'major'],
    ['VI', 'major'],
    ['VII', 'major'],
  ],
}

export const chordsInKey = (key: MusicKey): KeyChord[] =>
  spellScale(key).map((root, degree) => {
    const [roman, quality] = itemAt(CHORDS_BY_DEGREE[key.mode], degree)
    return { roman, root, quality, notes: spellChord({ root, quality }) }
  })

/** 'I V vi IV' → chords. */
export const chordsFromRomans = (key: MusicKey, romans: string): KeyChord[] => {
  const chords = chordsInKey(key)
  return romans.split(' ').map((roman) => {
    const chord = chords.find((candidate) => candidate.roman === roman)
    if (!chord) throw new RangeError(`No ${roman} chord in a ${key.mode} key`)
    return chord
  })
}

export interface HeardChord extends NamedChord {
  readonly bass: NoteName
  readonly isInverted: boolean
}

/** Tries the lowest note as the root first, so A-C-E-G is Am7 while C-E-G-A still reads as Am7 with C in the bass. */
export const identifyChord = (midis: readonly number[], preferredNames: readonly NoteName[] = []): HeardChord | null => {
  const pitches = [...new Set(midis.toSorted((a, b) => a - b).map(mod12))]
  for (const root of pitches) {
    const shape = pitches
      .map((pitch) => mod12(pitch - root))
      .sort((a, b) => a - b)
      .join()
    const quality = ALL_QUALITIES.find((name) => QUALITIES[name].halfSteps.join() === shape)
    if (quality) {
      const bass = nameOfPitch(itemAt(pitches, 0), preferredNames)
      return { root: nameOfPitch(root, preferredNames), quality, bass, isInverted: pitchClassOf(bass) !== root }
    }
  }
  return null
}
