import type { Note } from '@/core/theory/pitch'
import { Accidental } from './Accidental'
import { accidentalInSignature, ledgerPositions, yOf, type Clef } from './staffLayout'

const LEDGER_HALF_WIDTH = 13

interface StaffNoteProps {
  readonly note: Note
  readonly x: number
  readonly clef: Clef
  readonly signature: number
  readonly isHome: boolean
  readonly isNow: boolean
}

const headLook = (isHome: boolean, isNow: boolean) => {
  if (isHome) return 'fill-felt'
  return isNow ? 'fill-tone' : 'fill-ink'
}

export const StaffNote = ({ note, x, clef, signature, isHome, isNow }: StaffNoteProps) => {
  const y = yOf(note.position, clef)
  const needsSign = note.accidental !== accidentalInSignature(note.letter, signature)

  return (
    <>
      {ledgerPositions(note.position, clef).map((position) => (
        <line
          key={position}
          x1={x - LEDGER_HALF_WIDTH}
          x2={x + LEDGER_HALF_WIDTH}
          y1={yOf(position, clef)}
          y2={yOf(position, clef)}
          className="stroke-muted"
        />
      ))}
      {needsSign && <Accidental value={note.accidental} x={x - 20} y={y} />}
      <ellipse
        cx={x}
        cy={y}
        rx={isNow ? 9.6 : 7.6}
        ry={isNow ? 6.8 : 5.4}
        strokeWidth={isNow ? 2 : 0}
        transform={`rotate(-20 ${x} ${y})`}
        className={`stroke-ink ${headLook(isHome, isNow)}`}
      />
    </>
  )
}
