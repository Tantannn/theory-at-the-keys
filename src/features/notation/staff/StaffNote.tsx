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
}

export const StaffNote = ({ note, x, clef, signature, isHome }: StaffNoteProps) => {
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
        rx={7.6}
        ry={5.4}
        transform={`rotate(-20 ${x} ${y})`}
        className={isHome ? 'fill-felt' : 'fill-ink'}
      />
    </>
  )
}
