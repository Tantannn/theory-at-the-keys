import { useTranslate } from '@/core/i18n/locale'
import { parseRhythm } from '@/core/theory/rhythm'
import { BeatLights } from '@/features/instrument'
import { Button, Row } from '@/ui'
import { TASK_TEXT } from '../tasks/taskText'
import { meterOf, type RhythmStep } from '../types'
import { RhythmSheet } from './RhythmSheet'
import { chooseBpm, useRhythmSettings } from './rhythmSettings'
import { SpeedControl } from './SpeedControl'
import { DEFAULT_BPM, useRhythmDemo } from './useRhythmDemo'

interface RhythmTaskProps {
  readonly step: RhythmStep
}

export const RhythmTask = ({ step }: RhythmTaskProps) => {
  const t = useTranslate()

  const { bpm: suggestedBpm = DEFAULT_BPM } = step
  const meter = meterOf(step)
  const { bpm } = useRhythmSettings(suggestedBpm)
  const notes = parseRhythm(step.rhythm)
  const demo = useRhythmDemo({ notes, meter, bpm })
  const marks = new Map(demo.nowIndex === null ? [] : [[demo.nowIndex, 'now' as const]])

  const changeSpeed = (next: number) => {
    demo.stop()
    chooseBpm(suggestedBpm, next)
  }

  return (
    <div className="flex flex-col gap-3">
      <RhythmSheet notes={notes} meter={meter} marks={marks} run={demo.startMs === null ? null : { startMs: demo.startMs, bpm }} />
      <Row>
        <Button variant="primary" onClick={demo.isPlaying ? demo.stop : demo.play}>
          {t(demo.isPlaying ? TASK_TEXT.stop : TASK_TEXT.hearIt)}
        </Button>
        <BeatLights beatsPerBar={meter.beatsPerBar} beat={demo.beat} />
        <SpeedControl bpm={bpm} onChange={changeSpeed} />
      </Row>
    </div>
  )
}
