import { addShape, addWord } from './svgShapes'

/** Places on the sheet, all within one line of music. */
export interface PedalMark {
  readonly from: number
  /** The note where the foot comes up; null = after the last note of the line. */
  readonly lift: number | null
  /** The pedal goes straight down again, or was already down: drawn as a notch. */
  readonly isChangedAtStart: boolean
  readonly isChangedAtEnd: boolean
  readonly line: { readonly first: number; readonly last: number }
}

/** Room below the staff for the sign. */
export const PEDAL_SIGN_HEIGHT = 40

const DROP = 24
const WORD_WIDTH = 38
const NOTCH = 7
const RISE = 10

/** "Ped." and a line for as long as the foot is down. A notch in the line = up and down again. */
export const drawPedalMark = (svg: SVGSVGElement, symbols: ArrayLike<SVGGraphicsElement>, mark: PedalMark) => {
  const boxes = Array.from(symbols).slice(mark.line.first, mark.line.last + 1).map((symbol) => symbol.getBBox())
  const start = boxes[mark.from - mark.line.first]
  const lifted = mark.lift === null ? undefined : boxes[mark.lift - mark.line.first]
  if (!start) return
  const y = Math.max(...boxes.map((box) => box.y + box.height)) + DROP
  const lineStart = start.x + (mark.isChangedAtStart ? NOTCH : WORD_WIDTH)
  const lineEnd = lifted ? lifted.x - NOTCH : Math.max(...boxes.map((box) => box.x + box.width)) + NOTCH
  if (!mark.isChangedAtStart) addWord(svg, 'Ped.', start.x, y)
  const opening = mark.isChangedAtStart ? `M${start.x} ${y - RISE}L${lineStart} ${y}` : `M${lineStart} ${y}`
  const ending = mark.isChangedAtEnd ? `L${lineEnd + NOTCH} ${y - RISE}` : `v${-RISE}`
  addShape(svg, 'path', {
    d: `${opening}H${lineEnd}${ending}`,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.4',
  })
}
