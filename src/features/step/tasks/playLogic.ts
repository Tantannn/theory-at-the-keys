import { itemAt } from '@/core/listUtils'
import { parseMusic } from '@/core/theory/musicText'
import { mod12, prettyName, type Note, type NoteName } from '@/core/theory/pitch'
import { marksForNotes, type KeyMark, type KeyMarks } from '@/features/instrument'

export interface PlayTaskNotes {
  readonly notes: readonly Note[]
  /** Chords accept any order; melodies must go left to right. */
  readonly anyOrder: boolean
  /** Each note must be higher than the last one. */
  readonly isRising: boolean
}

interface PlayedKey {
  readonly midi: number
  readonly noteIndex: number
}

export interface PlayProgress {
  readonly found: readonly PlayedKey[]
  readonly wrongKey: number | null
  readonly isHinting: boolean
  /** No mistakes and no hints so far. */
  readonly isClean: boolean
}

export const NEW_PROGRESS: PlayProgress = { found: [], wrongKey: null, isHinting: false, isClean: true }

export const readTask = (want: string, isRising = false): PlayTaskNotes => {
  const music = parseMusic(want)
  return { notes: music.flat(), anyOrder: music.length === 1, isRising }
}

export const isComplete = ({ notes }: PlayTaskNotes, { found }: PlayProgress) => found.length === notes.length

export const isFound = ({ found }: PlayProgress, noteIndex: number) => found.some((key) => key.noteIndex === noteIndex)

/** Indexes of the notes that would be right to play now. */
const openNotes = ({ notes, anyOrder }: PlayTaskNotes, progress: PlayProgress) => {
  const missing = notes.map((_, i) => i).filter((i) => !isFound(progress, i))
  return anyOrder ? missing : missing.slice(0, 1)
}

const isSamePitch = (note: Note, midi: number) => mod12(note.midi) === mod12(midi)

const isAboveLast = ({ found }: PlayProgress, midi: number) => midi > (found.at(-1)?.midi ?? -Infinity)

/** The wrong key has the right name, but sits below the last note. */
export const isTooLow = (task: PlayTaskNotes, progress: PlayProgress) => {
  const { wrongKey } = progress
  return wrongKey !== null && task.isRising && openNotes(task, progress).some((i) => isSamePitch(itemAt(task.notes, i), wrongKey))
}

/** Octaves don't matter, so any piano size works, but a rising task has to go up. Returns the same object when nothing changed. */
export const playKey = (task: PlayTaskNotes, progress: PlayProgress, midi: number): PlayProgress => {
  if (isComplete(task, progress)) return progress
  const noteIndex = openNotes(task, progress).find((i) => isSamePitch(itemAt(task.notes, i), midi))
  if (noteIndex !== undefined && (!task.isRising || isAboveLast(progress, midi))) {
    return { ...progress, found: [...progress.found, { midi, noteIndex }], wrongKey: null, isHinting: false }
  }
  // Started too high to finish: the first note begins the climb again.
  if (task.isRising && isSamePitch(itemAt(task.notes, 0), midi)) {
    return { found: [{ midi, noteIndex: 0 }], wrongKey: null, isHinting: false, isClean: false }
  }
  const isRepeat = task.anyOrder && task.notes.some((note) => isSamePitch(note, midi))
  return isRepeat ? progress : { ...progress, wrongKey: midi, isHinting: false, isClean: false }
}

/** A rising task starts over when the note to show would be below the last one. */
export const askHint = (task: PlayTaskNotes, progress: PlayProgress): PlayProgress => {
  const [next] = openNotes(task, progress)
  const canGoOn = !task.isRising || next === undefined || isAboveLast(progress, itemAt(task.notes, next).midi)
  return { found: canGoOn ? progress.found : [], wrongKey: null, isHinting: true, isClean: false }
}

export const marksForProgress = (task: PlayTaskNotes, progress: PlayProgress, home?: NoteName): KeyMarks => {
  const hints = progress.isHinting ? openNotes(task, progress).map((i) => itemAt(task.notes, i)) : []
  const good = progress.found.map(({ midi, noteIndex }): [number, KeyMark] => [
    midi,
    { label: prettyName(itemAt(task.notes, noteIndex).name), tone: 'good' },
  ])
  const wrong: [number, KeyMark][] = progress.wrongKey === null ? [] : [[progress.wrongKey, { label: '✕', tone: 'bad' }]]
  return new Map([...good, ...marksForNotes(hints, home), ...wrong])
}
