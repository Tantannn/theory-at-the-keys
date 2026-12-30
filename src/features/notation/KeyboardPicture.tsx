import type { Text } from '@/core/i18n/text'
import { useTranslate } from '@/core/i18n/locale'
import { isBlackKey, mod12, pitchClassOf, prettyName, type Note, type NoteName } from '@/core/theory/pitch'

const WHITE_WIDTH = 24
const WHITE_HEIGHT = 78
const BLACK_WIDTH = 16
const BLACK_HEIGHT = 48
const OCTAVE = 12
/** C and F have no black key on their left, E and B none on their right: clean places to cut the keyboard. */
const LEFT_EDGES = new Set([0, 5])
const RIGHT_EDGES = new Set([4, 11])

const labelFor = (names: string): Text => ({ en: `Piano keys: ${names}`, vi: `Phím đàn piano: ${names}` })

const keysAround = (notes: readonly Note[]) => {
  const pitches = notes.map(({ midi }) => midi)
  let low = Math.min(...pitches)
  while (!LEFT_EDGES.has(mod12(low))) low -= 1
  let high = Math.max(...pitches, low + OCTAVE - 1)
  while (!RIGHT_EDGES.has(mod12(high))) high += 1
  return Array.from({ length: high - low + 1 }, (_, i) => low + i)
}

interface KeyboardPictureProps {
  readonly notes: readonly Note[]
  readonly home: NoteName | undefined
}

/** A small drawing of piano keys with dots on `notes`. To look at, not to play. */
export const KeyboardPicture = ({ notes, home }: KeyboardPictureProps) => {
  const t = useTranslate()

  const keys = keysAround(notes)
  const whites = keys.filter((midi) => !isBlackKey(midi))
  const width = whites.length * WHITE_WIDTH
  const middleOf = (midi: number) => {
    const whitesBelow = whites.filter((white) => white < midi).length
    return (isBlackKey(midi) ? whitesBelow : whitesBelow + 0.5) * WHITE_WIDTH
  }

  return (
    <svg
      viewBox={`-1 -1 ${width + 2} ${WHITE_HEIGHT + 2}`}
      width={width + 2}
      role="img"
      aria-label={t(labelFor(notes.map(({ name }) => prettyName(name)).join(', ')))}
      className="block h-auto max-w-full"
    >
      {whites.map((midi) => (
        <rect key={midi} x={middleOf(midi) - WHITE_WIDTH / 2} width={WHITE_WIDTH} height={WHITE_HEIGHT} rx={3} className="fill-ink stroke-ivory-ink" />
      ))}
      {keys.filter(isBlackKey).map((midi) => (
        <rect key={midi} x={middleOf(midi) - BLACK_WIDTH / 2} width={BLACK_WIDTH} height={BLACK_HEIGHT} rx={2} className="fill-bg stroke-ivory-ink" />
      ))}
      {notes.map(({ midi, name }) => {
        const x = middleOf(midi)
        const y = isBlackKey(midi) ? BLACK_HEIGHT - 11 : WHITE_HEIGHT - 14
        const isHome = home !== undefined && pitchClassOf(home) === mod12(midi)
        return (
          <g key={midi}>
            <circle cx={x} cy={y} r={9.5} className={isHome ? 'fill-mark-home' : 'fill-mark-tone'} />
            <text x={x} y={y + 4} textAnchor="middle" className="fill-on-felt text-[11px] font-bold">
              {prettyName(name)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
