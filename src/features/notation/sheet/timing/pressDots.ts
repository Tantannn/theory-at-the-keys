import { addShape } from '../svgShapes'
import { measureStops, placeAt, type SheetTimeline } from './sheetTimeline'

export type PressMark = 'good' | 'bad' | 'extra'

/** Where the player pressed, to compare with the notes. */
export interface SheetPresses {
  readonly timeline: SheetTimeline
  readonly presses: readonly { readonly ms: number; readonly mark: PressMark }[]
}

/** Room below the sheet for the dots. */
export const PRESS_DOT_HEIGHT = 22
const DOT_BELOW_STAFF = 46
const RADIUS = 4
const LINE_ABOVE_STAFF = 10
const MARK_CLASSES: Record<PressMark, string> = { good: 'sheet-good', bad: 'sheet-bad', extra: 'sheet-extra' }

/** A dot under the staff with a thin line up to it. Returns how to remove them. */
export const drawPressDots = (svg: SVGSVGElement, symbols: ArrayLike<SVGGraphicsElement>, { timeline, presses }: SheetPresses) => {
  const stops = measureStops(svg, symbols, timeline)
  const dots = presses.flatMap(({ ms, mark }) => {
    const place = placeAt(stops, ms)
    if (!place) return []
    const { x, y } = place
    const top = y + DOT_BELOW_STAFF - RADIUS
    const circle = `a${RADIUS} ${RADIUS} 0 1 1 0 ${2 * RADIUS}a${RADIUS} ${RADIUS} 0 1 1 0 ${-2 * RADIUS}`
    return [
      addShape(svg, 'path', {
        d: `M${x} ${y - LINE_ABOVE_STAFF}V${top}${circle}`,
        class: `sheet-press ${MARK_CLASSES[mark]}`,
        stroke: 'currentColor',
        'stroke-width': '1.25',
      }),
    ]
  })
  return () => dots.forEach((dot) => dot.remove())
}
