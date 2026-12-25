import { addShape } from '../svgShapes'
import { measureStops, type SheetTimeline } from './sheetTimeline'

/** A bar that runs along the sheet in time with the music. */
export interface Playhead extends SheetTimeline {
  /** When the first note is due, on the `performance.now()` clock. */
  readonly startMs: number
}

const HALF_HEIGHT = 26

/** The browser moves the bar by itself, so nothing runs per frame here. Returns how to remove it. */
export const runPlayhead = (svg: SVGSVGElement, symbols: ArrayLike<SVGGraphicsElement>, playhead: Playhead) => {
  const stops = measureStops(svg, symbols, playhead)
  if (stops.length === 0) return () => {}
  const bar = addShape(svg, 'path', {
    d: `M0 ${-HALF_HEIGHT}V${HALF_HEIGHT}`,
    class: 'sheet-playhead',
    'stroke-width': '3',
    'stroke-linecap': 'round',
  })
  const { startMs, endMs, leadMs } = playhead
  const duration = endMs + leadMs
  const run = bar.animate(
    stops.map(({ ms, x, y }) => ({ transform: `translate(${x}px, ${y}px)`, offset: (ms + leadMs) / duration })),
    { duration, fill: 'both' },
  )
  run.startTime = startMs - leadMs
  return () => {
    run.cancel()
    bar.remove()
  }
}
