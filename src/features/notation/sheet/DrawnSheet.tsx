import { renderAbc } from 'abcjs'
import { useEffect, useRef } from 'react'
import { Panel } from '@/ui'
import { drawOctaveBracket, OCTAVE_SIGN_HEIGHT, type OctaveSpan } from './octaveBracket'
import { addWord } from './svgShapes'
import { drawPedalMark, PEDAL_SIGN_HEIGHT, type PedalMark } from './pedalLine'
import { runPlayhead, type Playhead } from './timing/playhead'
import { drawPressDots, PRESS_DOT_HEIGHT, type SheetPresses } from './timing/pressDots'

export type SheetMark = 'now' | 'good' | 'bad'

const MARK_CLASSES: Record<SheetMark, string> = { now: 'sheet-now', good: 'sheet-good', bad: 'sheet-bad' }
/** Tablature numbers carry the note classes too: only symbols on the staff count. */
const STAFF_SYMBOLS = '.abcjs-note:not(.abcjs-tabNumber), .abcjs-rest:not(.abcjs-tabNumber)'
const GUITAR_TAB = [{ instrument: 'guitar' as const, label: '', tuning: ['E,', 'A,', 'D', 'G', 'B', 'e'] }]

const CAPTION_HEIGHT = 24
const CAPTION_SIZE = 13

const NO_PEDAL: readonly PedalMark[] = []

export interface SheetMusicProps {
  readonly abc: string
  readonly label: string
  /** Add a tablature line: which string and fret for each note. */
  readonly withTab?: boolean
  /** Drawing width before it is scaled to the page: smaller draws bigger notes. */
  readonly staffWidth: number
  readonly octaveUp?: OctaveSpan | undefined
  readonly pedal?: readonly PedalMark[]
  /** Short words above notes, by their place. Give an empty map to keep room for them and for `presses`. */
  readonly captions?: ReadonlyMap<number, string> | undefined
  readonly playhead?: Playhead | null
  readonly presses?: SheetPresses | null
  /** Colors for notes and rests, by their place on the sheet. */
  readonly marks: ReadonlyMap<number, SheetMark>
}

export const DrawnSheet = ({ abc, label, withTab = false, staffWidth, octaveUp, pedal = NO_PEDAL, captions, playhead = null, presses = null, marks }: SheetMusicProps) => {
  const sheetRef = useRef<HTMLDivElement>(null)

  const octaveFrom = octaveUp?.from
  const octaveTo = octaveUp?.to
  const roomForCaptions = captions === undefined ? 0 : CAPTION_HEIGHT
  const roomBelow = captions === undefined ? 8 : PRESS_DOT_HEIGHT

  useEffect(() => {
    const sheet = sheetRef.current
    if (!sheet) return
    renderAbc(sheet, abc, {
      responsive: 'resize',
      add_classes: true,
      staffwidth: staffWidth,
      ariaLabel: label,
      foregroundColor: 'currentColor',
      paddingtop: octaveFrom === undefined ? roomForCaptions : OCTAVE_SIGN_HEIGHT,
      paddingbottom: pedal.length === 0 ? roomBelow : PEDAL_SIGN_HEIGHT,
      paddingleft: 0,
      paddingright: 0,
      ...(withTab && { tablature: GUITAR_TAB }),
    })
    const svg = sheet.querySelector('svg')
    const symbols = sheet.querySelectorAll<SVGGraphicsElement>(STAFF_SYMBOLS)
    if (svg && octaveFrom !== undefined && octaveTo !== undefined) {
      drawOctaveBracket(svg, symbols, { from: octaveFrom, to: octaveTo })
    }
    if (svg) pedal.forEach((mark) => drawPedalMark(svg, symbols, mark))
    return () => sheet.replaceChildren()
  }, [abc, label, withTab, staffWidth, octaveFrom, octaveTo, pedal, roomForCaptions, roomBelow])

  useEffect(() => {
    const symbols = sheetRef.current?.querySelectorAll(STAFF_SYMBOLS)
    marks.forEach((mark, i) => symbols?.[i]?.classList.add(MARK_CLASSES[mark]))
    // Turn the page: long pieces run below the visible part.
    const [playing] = [...marks].find(([, mark]) => mark === 'now') ?? []
    if (playing !== undefined) symbols?.[playing]?.scrollIntoView({ block: 'nearest' })
    return () => marks.forEach((mark, i) => symbols?.[i]?.classList.remove(MARK_CLASSES[mark]))
  }, [marks])

  useEffect(() => {
    const svg = sheetRef.current?.querySelector('svg')
    const symbols = sheetRef.current?.querySelectorAll<SVGGraphicsElement>(STAFF_SYMBOLS)
    if (!svg || !captions) return
    const words = [...captions].flatMap(([place, word]) => {
      const box = symbols?.[place]?.getBBox()
      if (!box) return []
      const text = addWord(svg, word, box.x, box.y - 8, CAPTION_SIZE)
      const mark = marks.get(place)
      if (mark) text.classList.add(MARK_CLASSES[mark])
      return [text]
    })
    return () => words.forEach((word) => word.remove())
  }, [captions, marks])

  useEffect(() => {
    const svg = sheetRef.current?.querySelector('svg')
    if (!svg || !playhead) return
    return runPlayhead(svg, svg.querySelectorAll<SVGGraphicsElement>(STAFF_SYMBOLS), playhead)
  }, [playhead])

  useEffect(() => {
    const svg = sheetRef.current?.querySelector('svg')
    if (!svg || !presses) return
    return drawPressDots(svg, svg.querySelectorAll<SVGGraphicsElement>(STAFF_SYMBOLS), presses)
  }, [presses])

  return (
    <Panel>
      <div ref={sheetRef} />
    </Panel>
  )
}
