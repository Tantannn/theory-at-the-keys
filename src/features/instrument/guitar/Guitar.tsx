import { useRef } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { useStore } from '@/core/state/store'
import { marksStore } from '../marks/keyMarks'
import { demoStore, heldStore, tapStore } from '../playing/engine'
import { useScrollToDots } from '../marks/useScrollToDots'
import { Fret } from './Fret'
import { FRET_COUNT, OPEN_STRINGS } from './fretboard'
import { dotsFor, fretId, pressedFrets } from './fretDots'

const GUITAR_LABEL: Text = { en: 'Guitar, open strings to fret 12', vi: 'Đàn guitar, từ dây buông đến phím 12' }
const INLAY_FRETS = new Set([3, 5, 7, 9, 12])
const FRETS = Array.from({ length: FRET_COUNT + 1 }, (_, fret) => fret)
/** High E on top, like tablature and like looking down at your own guitar. */
const STRINGS_TOP_DOWN = OPEN_STRINGS.map((_, string) => string).reverse()

export const Guitar = () => {
  const t = useTranslate()
  const { marks, isChord } = useStore(marksStore)
  const held = useStore(heldStore)
  const demo = useStore(demoStore)
  const taps = useStore(tapStore)

  const scrollerRef = useRef<HTMLDivElement>(null)

  const dots = dotsFor({ marks, isChord, demo, taps })
  const pressed = pressedFrets(held, taps)

  useScrollToDots(scrollerRef, dots)

  return (
    <div ref={scrollerRef} className="overflow-x-auto overscroll-x-contain px-2 pt-2 pb-2.5 sm:px-5">
      <div role="group" aria-label={t(GUITAR_LABEL)} className="mx-auto max-w-6xl min-w-[780px] rounded-xl border border-line bg-neck py-1.5 select-none">
        <div aria-hidden className="grid grid-cols-[repeat(13,minmax(0,1fr))] pb-1 text-center font-mono text-xs text-muted">
          {FRETS.map((fret) => (
            <span key={fret} className={INLAY_FRETS.has(fret) ? 'font-bold' : 'opacity-60'}>
              {fret}
            </span>
          ))}
        </div>
        {STRINGS_TOP_DOWN.map((string) => (
          <div key={string} className="grid grid-cols-[repeat(13,minmax(0,1fr))]">
            {FRETS.map((fret) => {
              const id = fretId({ string, fret })
              return <Fret key={fret} at={{ string, fret }} mark={dots.get(id)} isPressed={pressed.has(id)} />
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
