import { useEffect } from 'react'
import { listenHeldHotkeys } from '@/core/hotkeys'
import { DockToolbar } from './DockToolbar'
import { Guitar } from './guitar/Guitar'
import { useInstrument } from './instrumentStore'
import { COMPUTER_KEYS } from './piano/keyboardLayout'
import { Piano } from './piano/Piano'
import { pressKey, releaseAllKeys, releaseKey } from './playing/engine'

const listenToComputerKeys = () => {
  const stopListening = listenHeldHotkeys({
    onDown: (code) => {
      const midi = COMPUTER_KEYS[code]
      if (midi !== undefined) pressKey(midi, { source: 'hardware' })
    },
    onUp: (code) => {
      const midi = COMPUTER_KEYS[code]
      if (midi !== undefined) releaseKey(midi)
    },
  })
  // A key released in another window never sends keyup here.
  window.addEventListener('blur', releaseAllKeys)
  return () => {
    stopListening()
    window.removeEventListener('blur', releaseAllKeys)
  }
}

export const InstrumentDock = () => {
  const instrument = useInstrument()

  useEffect(listenToComputerKeys, [])

  return (
    <footer className="border-t border-line bg-linear-to-b from-raised to-bg pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_32px_rgb(0_0_0/0.55)]">
      <DockToolbar />
      {instrument === 'guitar' ? <Guitar /> : <Piano />}
    </footer>
  )
}
