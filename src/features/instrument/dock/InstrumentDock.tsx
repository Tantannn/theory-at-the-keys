import { useEffect } from 'react'
import { listenHeldHotkeys } from '@/core/hotkeys'
import { useStore } from '@/core/state/store'
import { dockSettingsStore } from '../dockSettings'
import { DockToolbar } from './DockToolbar'
import { Guitar } from '../guitar/Guitar'
import { HideToggle } from './HideToggle'
import { useInstrument } from '../instrumentStore'
import { COMPUTER_KEYS } from '../piano/keyboardLayout'
import { Piano } from '../piano/Piano'
import { pressKey, releaseAllKeys, releaseKey } from '../playing/engine'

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
  const { isHidden } = useStore(dockSettingsStore)

  useEffect(listenToComputerKeys, [])

  return (
    <footer className="border-t border-line bg-linear-to-b from-raised to-bg pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_32px_rgb(0_0_0/0.55)]">
      <DockToolbar />
      <div className="flex items-center">
        {/* A phone on its side has no toolbar, so the button sits next to the keys. */}
        <HideToggle className={`m-1.5 shrink-0 [@media(height>=32rem)]:hidden ${isHidden ? 'ml-auto' : ''}`} />
        {/* The key mounts it again when shown, so it scrolls to the dots it missed. */}
        <div key={String(isHidden)} className={`min-w-0 flex-1 ${isHidden ? 'hidden roomy:block' : ''}`}>
          {instrument === 'guitar' ? <Guitar /> : <Piano />}
        </div>
      </div>
    </footer>
  )
}
