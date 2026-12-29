import { useTranslate } from '@/core/i18n/locale'
import { itemAt } from '@/core/listUtils'
import type { Chord } from '@/core/theory/musicText'
import { mod12, pitchClassOf, prettyName, type NoteName } from '@/core/theory/pitch'
import { Panel } from '@/ui'
import { gapLabel, gapLegend, rulerLabel } from './gapText'

const WIDTH = 520
const HEIGHT = 106
const MAX_UNIT = 60
const RULER_WIDTH = 440
const LINE_Y = 78

interface StepRulerProps {
  readonly music: readonly Chord[]
  readonly home?: NoteName | undefined
  /** What is sounding. */
  readonly now?: Chord | undefined
}

const dotLook = (isHome: boolean, isNow: boolean) => {
  if (isNow) return isHome ? 'fill-felt stroke-ink' : 'fill-tone stroke-ink'
  return isHome ? 'fill-felt stroke-felt' : 'fill-panel stroke-ink'
}

const nameLook = (isHome: boolean, isNow: boolean) => {
  if (isHome) return 'fill-on-felt'
  return isNow ? 'fill-bg' : 'fill-ink'
}

/** Notes on a ruler whose ticks are half steps, so distances are drawn to scale. */
export const StepRuler = ({ music, home, now }: StepRulerProps) => {
  const t = useTranslate()

  const notes = [...new Map(music.flat().map((note) => [note.midi, note])).values()].sort((a, b) => a.midi - b.midi)
  const lowest = itemAt(notes, 0).midi
  const span = itemAt(notes, notes.length - 1).midi - lowest
  const unit = Math.min(MAX_UNIT, RULER_WIDTH / Math.max(span, 1))
  const xOf = (midi: number) => WIDTH / 2 + (midi - lowest - span / 2) * unit
  const gaps = notes.slice(1).map((note, i) => {
    const from = itemAt(notes, i).midi
    return { from, to: note.midi, size: note.midi - from }
  })
  const sizes = gaps.map((gap) => gap.size)
  const names = notes.map((note) => prettyName(note.name)).join(', ')

  return (
    <Panel>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={t(rulerLabel(names, sizes))}
        className="block w-full"
      >
        <line x1={xOf(lowest)} x2={xOf(lowest + span)} y1={LINE_Y} y2={LINE_Y} className="stroke-muted" />
        {Array.from({ length: span + 1 }, (_, i) => xOf(lowest + i)).map((x) => (
          <line key={x} x1={x} x2={x} y1={LINE_Y - 7} y2={LINE_Y + 7} className="stroke-muted" />
        ))}
        {gaps.map(({ from, to, size }) => {
          const middle = (xOf(from) + xOf(to)) / 2
          const isHalf = size === 1
          return (
            <g key={from}>
              <path
                d={`M${xOf(from)} 56 Q${middle} 26 ${xOf(to)} 56`}
                fill="none"
                strokeWidth={2.5}
                className={isHalf ? 'stroke-felt' : 'stroke-tone'}
              />
              <text
                x={middle}
                y={28}
                textAnchor="middle"
                className={`text-[17px] font-bold ${isHalf ? 'fill-felt' : 'fill-tone'}`}
              >
                {t(gapLabel(size))}
              </text>
            </g>
          )
        })}
        {notes.map((note) => {
          const isHome = home !== undefined && pitchClassOf(home) === mod12(note.midi)
          const isNow = now?.some(({ midi }) => midi === note.midi) ?? false
          return (
            <g key={note.midi}>
              <circle
                cx={xOf(note.midi)}
                cy={LINE_Y}
                r={isNow ? 18 : 16}
                strokeWidth={isNow ? 3 : 1.5}
                className={dotLook(isHome, isNow)}
              />
              <text
                x={xOf(note.midi)}
                y={LINE_Y + 6}
                textAnchor="middle"
                className={`text-[16px] font-bold ${nameLook(isHome, isNow)}`}
              >
                {prettyName(note.name)}
              </text>
            </g>
          )
        })}
      </svg>
      <p className="text-[15px] text-muted">{t(gapLegend(sizes))}</p>
    </Panel>
  )
}
