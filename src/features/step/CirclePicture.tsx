import { useState } from 'react'
import { homeChordOf, identifyChord } from '@/core/theory/chords'
import type { Chord } from '@/core/theory/musicText'
import type { MusicKey } from '@/core/theory/scales'
import { playMusic, useInstrument, voiceChord } from '@/features/instrument'
import { CircleOfFifths } from '@/features/notation'

/** The key whose home chord this is. */
const keyOfChord = (chord: Chord): MusicKey | undefined => {
  const heard = identifyChord(chord.map(({ midi }) => midi), chord.map(({ name }) => name))
  if (heard?.quality !== 'major' && heard?.quality !== 'minor') return undefined
  return { root: heard.root, mode: heard.quality }
}

interface CirclePictureProps {
  /** The chord of the lesson that is sounding. */
  readonly now: Chord | undefined
}

/** The circle in a lesson: lights up the key that is sounding, from the lesson or from a press. */
export const CirclePicture = ({ now }: CirclePictureProps) => {
  const instrument = useInstrument()

  const [picked, setPicked] = useState<MusicKey | null>(null)

  const hearKey = (key: MusicKey) => {
    playMusic([voiceChord(instrument, homeChordOf(key))], undefined, { onStop: () => setPicked(null) })
    setPicked(key)
  }

  return <CircleOfFifths selected={picked ?? (now && keyOfChord(now))} onPick={hearKey} />
}
