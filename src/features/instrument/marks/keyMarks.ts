import { useEffect } from 'react'
import { createStore } from '@/core/state/store'
import { mod12, pitchClassOf, prettyName, type Note, type NoteName } from '@/core/theory/pitch'

export type MarkTone = 'home' | 'tone' | 'good' | 'bad'

export interface KeyMark {
  readonly label: string
  readonly tone: MarkTone
}

export type KeyMarks = ReadonlyMap<number, KeyMark>

interface ShownMarks {
  readonly marks: KeyMarks
  /** One chord: the guitar needs a hand shape with one note per string. */
  readonly isChord: boolean
}

const NO_MARKS: ShownMarks = { marks: new Map(), isChord: false }
export const marksStore = createStore(NO_MARKS)

export const MARK_COLORS: Record<MarkTone, string> = {
  home: 'bg-mark-home',
  tone: 'bg-mark-tone',
  good: 'bg-mark-good',
  bad: 'bg-mark-bad',
}

export const marksForNotes = (notes: readonly Note[], home?: NoteName): KeyMarks =>
  new Map(
    notes.map(({ midi, name }) => {
      const isHome = home !== undefined && pitchClassOf(home) === mod12(midi)
      return [midi, { label: prettyName(name), tone: isHome ? 'home' : 'tone' }]
    }),
  )

/** Finger numbers in place of note names, in the order the notes were given. */
export const withFingers = (marks: KeyMarks, fingers: readonly string[]): KeyMarks =>
  new Map([...marks].map(([midi, mark], i) => [midi, { ...mark, label: fingers[i] ?? mark.label }]))

/** Show dots on the instrument while the calling component is mounted. One caller at a time. */
export const useKeyMarks = (marks: KeyMarks, isChord = false) => {
  useEffect(() => {
    marksStore.update(() => ({ marks, isChord }))
    return () => marksStore.update(() => NO_MARKS)
  }, [marks, isChord])
}
