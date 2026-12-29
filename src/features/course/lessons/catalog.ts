import type { Instrument } from '@/features/instrument'
import type { Lesson, Stage } from '../types'
import { beyondKeys } from './beyondKeys'
import { borrowedChords } from './borrowedChords'
import { cadences } from './cadences'
import { chordShapes } from './chordShapes'
import { chordsInAKey } from './chordsInAKey'
import { circleOfFifths } from './circleOfFifths'
import { colorChords } from './colorChords'
import { counterpoint } from './counterpoint'
import { dimAug } from './dimAug'
import { extendedChords } from './extendedChords'
import { fluency } from './fluency'
import { fourParts } from './fourParts'
import { fretboard } from './fretboard'
import { halfAndWholeSteps } from './halfAndWholeSteps'
import { handPosition } from './handPosition'
import { homeNote } from './homeNote'
import { intervalQuality } from './intervalQuality'
import { intervals } from './intervals'
import { inversions } from './inversions'
import { jazzHarmony } from './jazzHarmony'
import { ledgerLines } from './ledgerLines'
import { loudAndSoft } from './loudAndSoft'
import { majorScale } from './majorScale'
import { meters } from './meters'
import { minorKeyChords } from './minorKeyChords'
import { minorKeys } from './minorKeys'
import { modes } from './modes'
import { modulation } from './modulation'
import { musicalForm } from './musicalForm'
import { oddMeters } from './oddMeters'
import { orchestration } from './orchestration'
import { pedal } from './pedal'
import { pentatonicBlues } from './pentatonicBlues'
import { polyrhythm } from './polyrhythm'
import { practicePieces } from './practicePieces'
import { progressions } from './progressions'
import { readingTheStaff } from './readingTheStaff'
import { realSong } from './realSong'
import { rhythm } from './rhythm'
import { romanNumerals } from './romanNumerals'
import { secondaryDominants } from './secondaryDominants'
import { seventhChords } from './seventhChords'
import { sheetSigns } from './sheetSigns'
import { susAdd } from './susAdd'
import { syncopation } from './syncopation'
import { technique } from './technique'
import { threeMinors } from './threeMinors'
import { triads } from './triads'
import { tuning } from './tuning'
import { twelveTone } from './twelveTone'

/** Course order: a lesson only uses ideas from the ones before it. A new lesson = one new file here + one line in this list. */
const STAGES: readonly Stage[] = [
  {
    title: { en: 'Stage 1: First notes and chords', vi: 'Chặng 1: Những nốt và hợp âm đầu tiên' },
    lessons: [
      halfAndWholeSteps,
      fretboard,
      majorScale,
      homeNote,
      handPosition,
      readingTheStaff,
      rhythm,
      intervals,
      triads,
      chordShapes,
      chordsInAKey,
      romanNumerals,
      progressions,
    ],
  },
  {
    title: { en: 'Stage 2: Keys and real sheet music', vi: 'Chặng 2: Các giọng và bản nhạc thật' },
    lessons: [
      minorKeys,
      circleOfFifths,
      realSong,
      inversions,
      ledgerLines,
      meters,
      loudAndSoft,
      sheetSigns,
      technique,
      pedal,
      practicePieces,
    ],
  },
  {
    title: { en: 'Stage 3: Richer chords and rhythm', vi: 'Chặng 3: Hợp âm và tiết tấu phong phú hơn' },
    lessons: [
      intervalQuality,
      dimAug,
      threeMinors,
      minorKeyChords,
      cadences,
      seventhChords,
      susAdd,
      pentatonicBlues,
      syncopation,
      fluency,
    ],
  },
  {
    title: { en: 'Stage 4: Color, style and form', vi: 'Chặng 4: Màu sắc, phong cách và hình thức' },
    lessons: [
      secondaryDominants,
      borrowedChords,
      modes,
      modulation,
      musicalForm,
      extendedChords,
      jazzHarmony,
      counterpoint,
      fourParts,
      colorChords,
    ],
  },
  {
    title: { en: 'Stage 5: Beyond the rules', vi: 'Chặng 5: Vượt khỏi quy tắc' },
    lessons: [
      orchestration,
      oddMeters,
      polyrhythm,
      tuning,
      beyondKeys,
      twelveTone,
    ],
  },
]

export const LESSONS: readonly Lesson[] = STAGES.flatMap(({ lessons }) => lessons)

export const stagesFor = (instrument: Instrument): Stage[] =>
  STAGES.map((stage) => ({
    ...stage,
    lessons: stage.lessons.filter((lesson) => lesson.instrument === undefined || lesson.instrument === instrument),
  }))

export const lessonsFor = (instrument: Instrument) => stagesFor(instrument).flatMap(({ lessons }) => lessons)
