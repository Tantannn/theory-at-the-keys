import { useTranslate } from '@/core/i18n/locale'
import type { Text, Translated } from '@/core/i18n/text'
import type { Chord } from '@/core/theory/musicText'
import { mod12, pitchClassOf, prettyName, type NoteName } from '@/core/theory/pitch'
import { Panel } from '@/ui'
import { Accidental } from './Accidental'
import { MusicGlyph } from './MusicGlyph'
import { BOTTOM_LINE_Y, LINE_GAP, signaturePositions, yOf, type Clef } from './staffLayout'
import { StaffNote } from './StaffNote'

const WIDTH = 460
const HEIGHT = 160
const EDGE = 8
const SIGNATURE_X = 56
const SIGNATURE_GAP = 13
const MAX_NOTE_GAP = 60
const NAME_Y = 152

const CLEF_NAMES: Record<Clef, Translated> = {
  treble: { en: 'Treble staff', vi: 'Khuông nhạc khóa Sol' },
  bass: { en: 'Bass staff', vi: 'Khuông nhạc khóa Fa' },
}
const NOTES_HIDDEN: Text = { en: 'notes to read', vi: 'các nốt cần đọc' }

interface StaffProps {
  readonly music: readonly Chord[]
  readonly clef: Clef
  readonly signature?: number
  readonly home?: NoteName | undefined
  /** For reading exercises: draw the notes without giving the answer away. */
  readonly hideNames?: boolean
  /** Place in the music of what is sounding. */
  readonly nowIndex?: number | null
}

export const Staff = ({ music, clef, signature = 0, home, hideNames = false, nowIndex = null }: StaffProps) => {
  const t = useTranslate()

  const signs = signaturePositions(signature, clef)
  const firstNoteX = SIGNATURE_X + 14 + signs.length * SIGNATURE_GAP
  const noteGap = Math.min(MAX_NOTE_GAP, (WIDTH - firstNoteX - 30) / Math.max(music.length, 1))
  const names = music.flat().map((note) => prettyName(note.name))
  const label = `${t(CLEF_NAMES[clef])}: ${hideNames ? t(NOTES_HIDDEN) : names.join(', ')}`

  return (
    <Panel>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={label}
        className="mx-auto block w-full max-w-[460px]"
      >
        {[0, 1, 2, 3, 4].map((line) => (
          <line
            key={line}
            x1={EDGE}
            x2={WIDTH - EDGE}
            y1={BOTTOM_LINE_Y - line * LINE_GAP}
            y2={BOTTOM_LINE_Y - line * LINE_GAP}
            className="stroke-muted"
          />
        ))}
        {clef === 'treble' ? (
          <MusicGlyph name="treble" x={14} top={yOf(32, clef) - 4.4 * LINE_GAP} height={7 * LINE_GAP} />
        ) : (
          <MusicGlyph name="bass" x={14} top={yOf(24, clef) - 1.05 * LINE_GAP} height={3.55 * LINE_GAP} />
        )}
        {signs.map((position, i) => (
          <Accidental key={position} value={signature} x={SIGNATURE_X + i * SIGNATURE_GAP} y={yOf(position, clef)} />
        ))}
        {music.map((chord, i) => {
          const x = firstNoteX + noteGap * (i + 0.6)
          const [first] = chord
          return (
            <g key={i}>
              {chord.map((note) => (
                <StaffNote
                  key={note.midi}
                  note={note}
                  x={x}
                  clef={clef}
                  signature={signature}
                  isHome={home !== undefined && pitchClassOf(home) === mod12(note.midi)}
                  isNow={i === nowIndex}
                />
              ))}
              {!hideNames && first && chord.length === 1 && (
                <text x={x} y={NAME_Y} textAnchor="middle" className="fill-muted text-[15px]">
                  {prettyName(first.name)}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    </Panel>
  )
}
