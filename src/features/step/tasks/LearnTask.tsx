import { useTranslate } from '@/core/i18n/locale'
import { parseMusic } from '@/core/theory/musicText'
import { withFingers, marksForNotes, playMusic, stopMusic, useHeldName, useKeyMarks } from '@/features/instrument'
import { Button, Row } from '@/ui'
import type { LearnStep } from '../types'
import { ChordCards } from './ChordCards'
import { TASK_TEXT, youPlayText } from './taskText'

const NOTES_IN_CHORD = 3

interface LearnTaskProps {
  readonly step: LearnStep
  /** Place in the music of what is sounding. */
  readonly nowIndex: number | null
  readonly onNow: (index: number | null) => void
}

export const LearnTask = ({ step, nowIndex, onNow }: LearnTaskProps) => {
  const t = useTranslate()
  const heldName = useHeldName()

  const music = parseMusic(step.music)
  const isProgression = music.length > 1 && music.every((chord) => chord.length >= NOTES_IN_CHORD)
  /** Marking every note at once would mix up the chord with the notes around it. */
  const marksFollowSound = music.length > 1 && music.some((chord) => chord.length >= NOTES_IN_CHORD)
  const now = nowIndex === null ? undefined : music[nowIndex]
  const noteMarks = marksForNotes(marksFollowSound && now ? now : music.flat(), step.home)
  const marks = step.fingers === undefined ? noteMarks : withFingers(noteMarks, step.fingers.split(' '))

  const hear = () => playMusic(music, step.tempoMs, { onEvent: onNow, onStop: () => onNow(null) })
  const hearOne = (index: number) => {
    playMusic(music.slice(index, index + 1), undefined, { onStop: () => onNow(null) })
    onNow(index)
  }

  useKeyMarks(marks, music.length === 1 || (marksFollowSound && now !== undefined && now.length >= NOTES_IN_CHORD))

  return (
    <>
      {isProgression && !step.picture && <ChordCards chords={music} home={step.home} nowIndex={nowIndex} onPlay={hearOne} />}
      <Row>
        <Button variant="primary" className="min-w-32" onClick={nowIndex === null ? hear : stopMusic}>
          {nowIndex === null ? `▶ ${t(TASK_TEXT.hearIt)}` : `■ ${t(TASK_TEXT.stop)}`}
        </Button>
        <p className="flex min-w-48 flex-1 items-center gap-2.5 rounded-xl border border-line bg-raised/80 px-3.5 py-2.5 text-sm">
          <span className={`size-2 shrink-0 rounded-full ${heldName ? 'animate-pulse bg-felt' : 'bg-tone'}`} />
          {t(heldName ? youPlayText(heldName) : TASK_TEXT.tryIt)}
        </p>
      </Row>
    </>
  )
}
