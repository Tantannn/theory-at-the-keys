import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { homeChordOf } from '@/core/theory/chords'
import type { MusicKey } from '@/core/theory/scales'
import { CircleOfFifths } from '@/features/notation'
import { playMusic, useInstrument, useStopMusicOnLeave, voiceChord } from '@/features/instrument'
import { Card, Page } from '@/ui'
import { EXPLORE_TEXT } from './exploreText'
import { KeyExplorer } from './KeyExplorer'

export const ExplorePage = () => {
  const t = useTranslate()
  const instrument = useInstrument()
  useStopMusicOnLeave()

  const [musicKey, setMusicKey] = useState<MusicKey>({ root: 'C', mode: 'major' })

  const pick = (next: MusicKey) => {
    setMusicKey(next)
    playMusic([voiceChord(instrument, homeChordOf(next))])
  }

  return (
    <Page>
      <div className="mx-auto grid max-w-5xl items-start gap-4 md:grid-cols-[320px_minmax(0,1fr)]">
      <Card className="flex flex-col gap-3 p-4">
        <CircleOfFifths selected={musicKey} onPick={pick} />
        <p className="text-[15px] text-muted">
          {t(EXPLORE_TEXT.pickKey)}
        </p>
      </Card>
      <KeyExplorer key={`${musicKey.root} ${musicKey.mode}`} musicKey={musicKey} />
    </div>
    </Page>
  )
}
