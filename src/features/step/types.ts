import type { Text } from '@/core/i18n/text'
import type { NoteName } from '@/core/theory/pitch'
import type { Meter } from '@/core/theory/rhythm'
import type { Clef } from '@/features/notation'
import type { Instrument, Tempo } from '@/features/instrument'

/** Real sheet music for one or two hands. See `parseSheet` for the text. */
export interface ScoreText {
  readonly right: string
  readonly left?: string
  readonly beatsPerBar: 3 | 4
  /** When the right pedal is down, see `parsePedal`. */
  readonly pedal?: string
  /** Major key, C when left out. Notes outside the key cannot be written. */
  readonly key?: NoteName
}

export type StepPicture =
  | { readonly kind: 'ruler' }
  | { readonly kind: 'circle' }
  | { readonly kind: 'handShape' }
  | { readonly kind: 'staff'; readonly clef: Clef; readonly signature?: number }
  | { readonly kind: 'noteValues'; readonly lengths: readonly number[] }
  | { readonly kind: 'sheet'; readonly score: ScoreText }

/** Replaces the piano wording when someone learns on guitar. */
interface GuitarVersion {
  readonly title?: Text
  readonly text?: Text
  readonly explain?: Text
  readonly music?: string
}

interface StepBase {
  /** Saved progress points at this id: never reuse or rename one. */
  readonly id: string
  readonly title: Text
  readonly text?: Text
  /** Drawn in felt red: the note that feels like home. */
  readonly home?: NoteName
  readonly picture?: StepPicture
  readonly onGuitar?: GuitarVersion
}

/** Read and listen. `music` uses lesson notation, see `parseMusic`. */
export interface LearnStep extends StepBase {
  readonly kind: 'learn'
  readonly music: string
  readonly tempoMs?: Tempo
  /** Show these on the keys instead of note names: '1 2 3', one per note. */
  readonly fingers?: string
}

/** The piano checks what is played, in any octave. A single "C4+E4+G4" chord can be played in any order. */
export interface PlayStep extends StepBase {
  readonly kind: 'play'
  readonly want: string
  /** Every note must be higher than the one before, for tasks about which note is at the bottom. */
  readonly isRising?: boolean
  readonly explain: Text
  /** Why this key is wrong, after `found` right notes. */
  readonly whyWrong?: (midi: number, found: number) => Text
}

export interface QuizStep extends StepBase {
  readonly kind: 'quiz'
  /** Music to judge by ear. */
  readonly ear?: string
  readonly answer: Text
  readonly others: readonly Text[]
  /** Show choices in this order instead of shuffling. Must contain the `answer` object itself. */
  readonly fixedOrder?: readonly Text[]
  readonly explain: Text
  readonly whyWrong?: (choice: Text) => Text
}

/** `rhythm` uses `parseRhythm` text: lengths in eighth notes, `r` for a rest. */
interface Rhythm extends Meter {
  readonly rhythm: string
  readonly bpm?: number
}

export const meterOf = ({ beatsPerBar, eighthsPerBeat, beatGroups }: Meter): Meter => ({ beatsPerBar, eighthsPerBeat, beatGroups })

/** See and hear a rhythm over the metronome. */
export interface RhythmStep extends StepBase, Rhythm {
  readonly kind: 'rhythm'
}

/** Tap the rhythm in time, on anything that plays a note. */
export interface TapStep extends StepBase, Rhythm {
  readonly kind: 'tap'
  readonly explain: Text
}

/** Read a line of sheet music while it plays. */
export interface ScoreStep extends StepBase {
  readonly kind: 'score'
  readonly score: ScoreText
  readonly bpm?: number
}

export type TaskStep = PlayStep | QuizStep | TapStep
export type Step = LearnStep | RhythmStep | ScoreStep | TaskStep

export const stepFor = (instrument: Instrument, step: Step): Step =>
  instrument === 'guitar' ? { ...step, ...step.onGuitar } : step

const TASK_KINDS: ReadonlySet<Step['kind']> = new Set<TaskStep['kind']>(['play', 'quiz', 'tap'])

export const isTask = (step: Step): step is TaskStep => TASK_KINDS.has(step.kind)
