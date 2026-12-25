import { MUSIC_GLYPHS, type MusicGlyphName } from './musicGlyphs'

interface MusicGlyphProps {
  readonly name: MusicGlyphName
  readonly x: number
  readonly top: number
  readonly height: number
}

/** Fits the glyph's ink to a box, so clefs and accidentals sit exactly on their lines. */
export const MusicGlyph = ({ name, x, top, height }: MusicGlyphProps) => {
  const glyph = MUSIC_GLYPHS[name]
  const scale = height / glyph.height

  return (
    <path
      d={glyph.path}
      className="fill-ink"
      transform={`translate(${x - glyph.x * scale} ${top - glyph.y * scale}) scale(${scale})`}
    />
  )
}
