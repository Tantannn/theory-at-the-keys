import { homeChordOf } from '@/core/theory/chords'
import { parseMusic } from '@/core/theory/musicText'
import { CircleOfFifths, HandShape, NoteValueLegend, Staff, StepRuler } from '@/features/notation'
import { playMusic, useInstrument, voiceChord } from '@/features/instrument'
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
}

export const StepPictureView = ({ step }: StepPictureViewProps) => {
  const instrument = useInstrument()

  const { picture, home } = step
  if (!picture) return null

  switch (picture.kind) {
    case 'ruler':
      return <StepRuler music={musicOf(step)} home={home} />
    case 'circle':
      return <CircleOfFifths onPick={(key) => playMusic([voiceChord(instrument, homeChordOf(key))])} />
    case 'handShape':
      return <HandShape />
    case 'noteValues':
      return <NoteValueLegend lengths={picture.lengths} />
    case 'sheet':
      return <ScoreSheet score={picture.score} />
    case 'staff':
      return (
        <Staff
          music={musicOf(step)}
          clef={picture.clef}
          signature={picture.signature ?? 0}
          home={home}
          hideNames={step.kind !== 'learn'}
        />
      )
  }
}
