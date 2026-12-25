import { useEffect, useEffectEvent } from 'react'
import { useStore } from '@/core/state/store'
import { heldStore, listenToNotes, stopMusic, type NoteListener } from './playing/engine'

/** React to every key the person presses, from any input. */
export const useNoteInput = (onNote: NoteListener) => {
  const handleNote = useEffectEvent(onNote)

  useEffect(() => listenToNotes((midi, source) => handleNote(midi, source)), [])
}

export const useHeldKeys = () => useStore(heldStore)

/** Pages call this so an example never keeps playing on the next page. */
export const useStopMusicOnLeave = () => {
  useEffect(() => stopMusic, [])
}
