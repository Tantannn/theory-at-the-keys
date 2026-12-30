import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { parseRhythm, type RhythmNote } from '@/core/theory/rhythm'
import { BeatLights, tapNote } from '@/features/instrument'
import type { SheetMark } from '@/features/notation'
import { Button, Row } from '@/ui'
import { Feedback, type FeedbackMessage } from '../../tasks/Feedback'
import { TASK_TEXT } from '../../tasks/taskText'
import { meterOf, type TapStep } from '../../types'
import { RhythmSheet } from '../RhythmSheet'
import { chooseBpm, toggleBar, useRhythmSettings } from '../rhythmSettings'
import { SpeedControl } from '../SpeedControl'
import { captionFor, describeMistakes, type JudgedTap, type TapJudgement } from './tapLogic'
import { DEFAULT_BPM, RHYTHM_MIDI, useRhythmDemo } from '../useRhythmDemo'
import { useTapAttempt } from './useTapAttempt'

const PAD_KEYS = new Set([' ', 'Enter'])

const FAILURES_BEFORE_ADVICE = 2

/** Taps are judged per note, the sheet also counts rests. */
const placesToTap = (notes: readonly RhythmNote[]) => notes.flatMap(({ isRest }, i) => (isRest ? [] : [i]))

const marksFor = (notes: readonly RhythmNote[], { results }: TapJudgement): ReadonlyMap<number, SheetMark> =>
  new Map(placesToTap(notes).map((place, i) => [place, results[i] === 'hit' ? 'good' : 'bad']))

const captionsFor = (notes: readonly RhythmNote[], judgement: TapJudgement | null): ReadonlyMap<number, string> =>
  new Map(judgement ? placesToTap(notes).map((place, i) => [place, captionFor(judgement.offsets[i] ?? null)]) : [])

const PRESS_MARKS = { hit: 'good', early: 'bad', late: 'bad', extra: 'extra' } as const satisfies Record<JudgedTap['result'], string>

const pressesFor = ({ taps }: TapJudgement) => taps.map(({ ms, result }) => ({ ms, mark: PRESS_MARKS[result] }))

interface TapTaskProps {
  readonly step: TapStep
  readonly onSolved: (isClean: boolean) => void
}

export const TapTask = ({ step, onSolved }: TapTaskProps) => {
  const t = useTranslate()

  const padRef = useRef<HTMLButtonElement>(null)

  const [failures, setFailures] = useState(0)
  const [isSolved, setIsSolved] = useState(false)

  const { bpm: suggestedBpm = DEFAULT_BPM } = step
  const meter = meterOf(step)
  const { bpm, showsBar } = useRhythmSettings(suggestedBpm)
  const notes = parseRhythm(step.rhythm)
  const demo = useRhythmDemo({ notes, meter, bpm })
  const attempt = useTapAttempt({
    notes,
    meter,
    bpm,
    onJudged: ({ isPassed }) => {
      if (!isPassed) setFailures(failures + 1)
      if (!isPassed || isSolved) return
      setIsSolved(true)
      onSolved(failures === 0)
    },
  })

  const { judgement } = attempt
  const startMs = attempt.startMs ?? demo.startMs
  const reviewed = demo.isPlaying ? null : judgement
  const run = showsBar && startMs !== null ? { startMs, bpm } : null

  const describe = (): FeedbackMessage | null => {
    if (attempt.isRunning) return { tone: 'good', text: t(attempt.isCountIn ? TASK_TEXT.countIn : TASK_TEXT.tapNow) }
    if (!judgement) return null
    if (judgement.isPassed) return { tone: 'good', text: `${t(TASK_TEXT.right)} ${t(step.explain)}` }
    return { tone: 'bad', text: [describeMistakes(judgement), ...(failures >= FAILURES_BEFORE_ADVICE ? [TASK_TEXT.slowDown] : [])].map(t).join(' ') }
  }
  const sheetMarks = (): ReadonlyMap<number, SheetMark> => {
    if (demo.nowIndex !== null) return new Map([[demo.nowIndex, 'now']])
    return judgement ? marksFor(notes, judgement) : new Map()
  }

  const start = () => {
    attempt.start()
    // Space must tap from now on, not press Start again.
    padRef.current?.focus()
  }
  const hear = () => {
    attempt.stop()
    demo.play()
  }
  const changeSpeed = (next: number) => {
    demo.stop()
    attempt.reset()
    chooseBpm(suggestedBpm, next)
  }
  const tapByPointer = (event: PointerEvent) => {
    if (event.button === 0) tapNote(RHYTHM_MIDI)
  }
  const tapByKey = (event: KeyboardEvent) => {
    if (!PAD_KEYS.has(event.key)) return
    event.preventDefault()
    if (!event.repeat) tapNote(RHYTHM_MIDI)
  }

  return (
    <div className="flex flex-col gap-3">
      <RhythmSheet notes={notes} meter={meter} marks={sheetMarks()} captions={captionsFor(notes, reviewed)}
        run={run}
        review={reviewed && { bpm, presses: pressesFor(reviewed) }}
      />
      <Feedback message={describe()} />
      <Row>
        <Button variant="primary" onClick={attempt.isRunning ? attempt.stop : start}>
          {t(attempt.isRunning ? TASK_TEXT.stop : TASK_TEXT.start)}
        </Button>
        <Button onClick={demo.isPlaying ? demo.stop : hear}>{t(demo.isPlaying ? TASK_TEXT.stop : TASK_TEXT.hearIt)}</Button>
        <BeatLights beatsPerBar={meter.beatsPerBar} beat={attempt.beat ?? demo.beat} />
        <SpeedControl bpm={bpm} onChange={changeSpeed} />
        <Button aria-pressed={showsBar} onClick={toggleBar}>
          {t(TASK_TEXT.movingBar)}
        </Button>
      </Row>
      <Button
        ref={padRef}
        className="h-14 w-full touch-manipulation scroll-mb-24 font-bold select-none active:border-felt roomy:scroll-mb-2"
        onPointerDown={tapByPointer}
        onKeyDown={tapByKey}
      >
        {t(TASK_TEXT.tapPad)}
      </Button>
      {judgement && <p className="text-sm text-muted">{t(TASK_TEXT.timingNumbers)}</p>}
    </div>
  )
}
