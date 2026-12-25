import { createKeyReader } from './physicalKey'

export interface HeldHotkeys {
  readonly onDown: (code: string) => void
  readonly onUp: (code: string) => void
}

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) && !target.matches('[type=checkbox], [type=range]')

/**
 * The app's only window-level key listener. Owner: the piano (letter keys play notes).
 * `code` is the physical key, so the layout stays piano-shaped on AZERTY and QWERTZ.
 */
export const listenHeldHotkeys = ({ onDown, onUp }: HeldHotkeys): (() => void) => {
  const controller = new AbortController()
  const { signal } = controller
  const readDown = createKeyReader()
  const readUp = createKeyReader()
  const down = (event: KeyboardEvent) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || isTypingTarget(event.target)) return
    const code = readDown(event)
    if (code !== null) onDown(code)
  }
  const up = (event: KeyboardEvent) => {
    const code = readUp(event)
    if (code !== null) onUp(code)
  }
  /* eslint-disable no-restricted-syntax -- this file is the hotkey layer */
  window.addEventListener('keydown', down, { signal })
  window.addEventListener('keyup', up, { signal })
  /* eslint-enable no-restricted-syntax */
  return () => controller.abort()
}
