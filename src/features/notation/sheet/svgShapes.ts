const SVG = 'http://www.w3.org/2000/svg'

/** Adds a sign that abcjs cannot draw to a finished sheet. */
export const addShape = (svg: SVGSVGElement, tag: 'text' | 'path', attributes: Readonly<Record<string, string>>) => {
  const shape = document.createElementNS(SVG, tag)
  Object.entries(attributes).forEach(([name, value]) => shape.setAttribute(name, value))
  svg.append(shape)
  return shape
}

export const addWord = (svg: SVGSVGElement, word: string, x: number, y: number, size = 16) => {
  const text = addShape(svg, 'text', {
    x: String(x),
    y: String(y),
    fill: 'currentColor',
    stroke: 'none',
    'font-size': String(size),
    'font-style': 'italic',
    'font-weight': '700',
  })
  text.textContent = word
  return text
}
