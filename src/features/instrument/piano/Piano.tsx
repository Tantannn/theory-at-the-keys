import { useRef } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { useStore } from '@/core/state/store'
import { dockSettingsStore } from '../dockSettings'
import { marksStore } from '../marks/keyMarks'
import { demoStore, heldStore } from '../playing/engine'
import { useScrollToDots } from '../marks/useScrollToDots'
import { PIANO_KEYS } from './keyboardLayout'
import { PianoKey } from './PianoKey'

const PIANO_LABEL: Text = { en: 'Piano, C3 to B5', vi: 'Đàn piano, từ C3 đến B5' }

export const Piano = () => {
  const t = useTranslate()
  const { marks } = useStore(marksStore)
  const held = useStore(heldStore)
  const demo = useStore(demoStore)
  const settings = useStore(dockSettingsStore)

  const scrollerRef = useRef<HTMLDivElement>(null)

  useScrollToDots(scrollerRef, marks)

  return (
    <div ref={scrollerRef} className="overflow-x-auto overscroll-x-contain px-2 pt-2 pb-2.5 sm:px-5">
      <div
        role="group"
        aria-label={t(PIANO_LABEL)}
        className="relative mx-auto h-[clamp(100px,18vh,160px)] max-w-6xl min-w-[780px] select-none"
      >
        {PIANO_KEYS.map((spec) => (
          <PianoKey
            key={spec.midi}
            spec={spec}
            mark={marks.get(spec.midi)}
            settings={settings}
            isDown={held.has(spec.midi) || demo.has(spec.midi)}
          />
        ))}
      </div>
    </div>
  )
}
