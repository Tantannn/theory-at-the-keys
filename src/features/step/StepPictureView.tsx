import { parseMusic } from '@/core/theory/musicText'
import { HandShape, NoteValueLegend, Staff, StepRuler } from '@/features/notation'
import { CirclePicture } from './CirclePicture'
import { ScoreSheet } from './score/ScoreSheet'
import type { Step } from './types'

const musicOf = (step: Step) => {
  switch (step.kind) {
    case 'learn':
      return parseMusic(step.music)
    case 'play':
      return parseMusic(step.want)
    case 'quiz':
      return step.ear === undefined ? [] : parseMusic(step.ear)
    case 'rhythm':
    case 'tap':
    case 'score':
      return []
  }
}

interface StepPictureViewProps {
  readonly step: Step
  /** Place in the music of what is sounding. */
  readonly nowIndex: number | null
}

export const StepPictureView = ({ step, nowIndex }: StepPictureViewProps) => {
  const { picture, home } = step
  if (!picture) return null

  const music = musicOf(step)
  const now = nowIndex === null ? undefined : music[nowIndex]

  switch (picture.kind) {
    case 'ruler':
      return <StepRuler music={music} home={home} now={now} />
    case 'circle':
      return <CirclePicture now={now} />
    case 'handShape':
      return <HandShape />
    case 'noteValues':
      return <NoteValueLegend lengths={picture.lengths} />
    case 'sheet':
      return <ScoreSheet score={picture.score} />
    case 'staff':
      return (
        <Staff
          music={music}
          nowIndex={nowIndex}
          clef={picture.clef}
          signature={picture.signature ?? 0}
          home={home}
          hideNames={step.kind !== 'learn'}
        />
      )
  }
}
