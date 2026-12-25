import type { MouseEvent, PointerEvent } from 'react'
import type { FretPosition } from '../guitar/fretboard'
import { pressKey, releaseKey } from './engine'

const ASSISTIVE_CLICK_MS = 400

/** Handlers for one on-screen key or fret. */
export const pressHandlers = (midi: number, at?: FretPosition) => {
  const press = () => pressKey(midi, { source: 'screen', ...(at && { at }) })
  const release = () => releaseKey(midi)

  return {
    onMouseDown: (event: MouseEvent) => event.preventDefault(),
    onPointerDown: (event: PointerEvent) => {
      if (event.button === 0) press()
    },
    onPointerUp: release,
    onPointerLeave: release,
    onPointerCancel: release,
    // Screen readers send a click with no pointer events before it.
    onClick: (event: MouseEvent) => {
      if (event.detail !== 0) return
      press()
      window.setTimeout(release, ASSISTIVE_CLICK_MS)
    },
  }
}
