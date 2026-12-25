import { addShape, addWord } from './svgShapes'

/** Places on the sheet of the first and last note under the sign. */
export interface OctaveSpan {
  readonly from: number
  readonly to: number
}

/** Room above the staff for the sign. */
export const OCTAVE_SIGN_HEIGHT = 26

const GAP = 6
const TEXT_WIDTH = 34
const HOOK = 8

/** abcjs has no 8va sign, so it is drawn over the finished sheet: "8va", a dashed line and a hook at the end. */
export const drawOctaveBracket = (svg: SVGSVGElement, symbols: ArrayLike<SVGGraphicsElement>, { from, to }: OctaveSpan) => {
  const staff = svg.querySelector<SVGGraphicsElement>('.abcjs-staff')
  const under = Array.from(symbols).slice(from, to + 1).map((symbol) => symbol.getBBox())
  const first = under[0]
  const last = under.at(-1)
  if (!staff || !first || !last) return
  const baseline = Math.min(staff.getBBox().y, ...under.map(({ y }) => y)) - GAP
  const lineY = baseline - 5
  addWord(svg, '8va', first.x, baseline)
  addShape(svg, 'path', {
    d: `M${first.x + TEXT_WIDTH} ${lineY}H${Math.max(last.x + last.width, first.x + TEXT_WIDTH + HOOK)}v${HOOK}`,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-dasharray': '4 3',
  })
}
