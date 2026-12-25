import { MusicGlyph } from './MusicGlyph'

interface AccidentalProps {
  readonly value: number
  readonly x: number
  readonly y: number
}

export const Accidental = ({ value, x, y }: AccidentalProps) => {
  if (value < 0) return <MusicGlyph name="flat" x={x} top={y - 21} height={29} />
  return <MusicGlyph name={value > 0 ? 'sharp' : 'natural'} x={x} top={y - 16} height={32} />
}
