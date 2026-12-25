import { chordsInAKey } from './chordsInAKey'
import { chordShapes } from './chordShapes'
import { circleOfFifths } from './circleOfFifths'
import { fretboard } from './fretboard'
import { halfAndWholeSteps } from './halfAndWholeSteps'
import { handPosition } from './handPosition'
import { homeNote } from './homeNote'
import { intervals } from './intervals'
import { inversions } from './inversions'
import { majorScale } from './majorScale'
import { minorKeys } from './minorKeys'
import { pedal } from './pedal'
import { practicePieces } from './practicePieces'
import { progressions } from './progressions'
import { readingTheStaff } from './readingTheStaff'
import { realSong } from './realSong'
import { rhythm } from './rhythm'
import { romanNumerals } from './romanNumerals'
import { seventhChords } from './seventhChords'
import { sheetSigns } from './sheetSigns'
import { technique } from './technique'
import { triads } from './triads'
import type { Instrument } from '@/features/instrument'
import type { Lesson } from '../types'

/** Course order. A new lesson = one new file here + one line in this list. */
export const LESSONS: readonly Lesson[] = [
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
  pedal,
  inversions,
  minorKeys,
  seventhChords,
  circleOfFifths,
  sheetSigns,
  technique,
  realSong,
  practicePieces,
]

export const lessonsFor = (instrument: Instrument) =>
  LESSONS.filter((lesson) => lesson.instrument === undefined || lesson.instrument === instrument)
