/** When each symbol on a sheet is due. */
export interface SheetTimeline {
  /** Milliseconds from the start, one per note or rest in the order they are drawn. */
  readonly timesMs: readonly number[]
  readonly endMs: number
  /** How long before the first note the sheet's time begins. */
  readonly leadMs: number
}

export interface Stop {
  readonly ms: number
  readonly x: number
  readonly y: number
}

type Box = Pick<DOMRect, 'x' | 'y' | 'width' | 'height'>

const HEAD_CENTER = 6
const LEAD_WIDTH = 34

/** Where each moment is on the sheet. A line break is in two places at once: the end and the new start. */
export const stopsFor = (boxes: readonly Box[], staffs: readonly Box[], { timesMs, endMs, leadMs }: SheetTimeline): Stop[] => {
  let line = 0
  const stops = boxes.flatMap((box, i): Stop[] => {
    const ms = timesMs[i] ?? endMs
    const before = boxes[i - 1]
    const ended = staffs[line]
    const isNewLine = before !== undefined && box.x < before.x
    if (isNewLine) line += 1
    const here = { ms, x: box.x + HEAD_CENTER, y: staffs[line]?.y ?? box.y }
    return isNewLine && ended ? [{ ms, x: ended.x + ended.width, y: ended.y }, here] : [here]
  })
  const [first] = stops
  const last = stops.at(-1)
  if (!first || !last) return []
  const staff = staffs[line]
  return [
    { ...first, ms: -leadMs, x: first.x - LEAD_WIDTH },
    ...stops,
    { ...last, ms: endMs, x: staff ? staff.x + staff.width : last.x },
  ]
}

/** Between two notes, time runs evenly from one to the next. */
export const placeAt = (stops: readonly Stop[], ms: number): Stop | null => {
  const next = stops.findIndex((stop) => stop.ms > ms)
  if (next === -1) return stops.at(-1) ?? null
  const to = stops[next]
  const from = stops[next - 1]
  if (!to || !from) return to ?? null
  const share = (ms - from.ms) / (to.ms - from.ms)
  return { ms, x: from.x + (to.x - from.x) * share, y: from.y }
}

export const measureStops = (svg: SVGSVGElement, symbols: ArrayLike<SVGGraphicsElement>, timeline: SheetTimeline) => {
  const measure = (shapes: ArrayLike<SVGGraphicsElement>) => Array.from(shapes).map((shape) => shape.getBBox())
  return stopsFor(measure(symbols), measure(svg.querySelectorAll<SVGGraphicsElement>('.abcjs-staff')), timeline)
}
