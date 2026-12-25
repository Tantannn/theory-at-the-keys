import { itemAt } from '@/core/listUtils'
import { parseMusic } from '@/core/theory/musicText'
import { mod12, prettyName, type Note, type NoteName } from '@/core/theory/pitch'
import { marksForNotes, type KeyMark, type KeyMarks } from '@/features/instrument'

export interface PlayTaskNotes {
  readonly notes: readonly Note[]
  /** Chords accept any order; melodies must go left to right. */
  readonly anyOrder: boolean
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

export const readTask = (want: string): PlayTaskNotes => {
  const music = parseMusic(want)
  return { notes: music.flat(), anyOrder: music.length === 1 }
}

export const isComplete = ({ notes }: PlayTaskNotes, { found }: PlayProgress) => found.length === notes.length

export const isFound = ({ found }: PlayProgress, noteIndex: number) => found.some((key) => key.noteIndex === noteIndex)

/** Indexes of the notes that would be right to play now. */
const openNotes = ({ notes, anyOrder }: PlayTaskNotes, progress: PlayProgress) => {
  const missing = notes.map((_, i) => i).filter((i) => !isFound(progress, i))
  return anyOrder ? missing : missing.slice(0, 1)
}

/** Octaves don't matter, so any piano size works. Returns the same object when nothing changed. */
export const playKey = (task: PlayTaskNotes, progress: PlayProgress, midi: number): PlayProgress => {
  if (isComplete(task, progress)) return progress
  const isSamePitch = (note: Note) => mod12(note.midi) === mod12(midi)
  const noteIndex = openNotes(task, progress).find((i) => isSamePitch(itemAt(task.notes, i)))
  if (noteIndex !== undefined) {
    return { ...progress, found: [...progress.found, { midi, noteIndex }], wrongKey: null, isHinting: false }
  }
  const isRepeat = task.anyOrder && task.notes.some(isSamePitch)
  return isRepeat ? progress : { ...progress, wrongKey: midi, isHinting: false, isClean: false }
}

export const askHint = (progress: PlayProgress): PlayProgress => ({
  ...progress,
  wrongKey: null,
  isHinting: true,
  isClean: false,
})

export const marksForProgress = (task: PlayTaskNotes, progress: PlayProgress, home?: NoteName): KeyMarks => {
  const hints = progress.isHinting ? openNotes(task, progress).map((i) => itemAt(task.notes, i)) : []
  const good = progress.found.map(({ midi, noteIndex }): [number, KeyMark] => [
    midi,
    { label: prettyName(itemAt(task.notes, noteIndex).name), tone: 'good' },
  ])
  const wrong: [number, KeyMark][] = progress.wrongKey === null ? [] : [[progress.wrongKey, { label: '✕', tone: 'bad' }]]
  return new Map([...good, ...marksForNotes(hints, home), ...wrong])
}
