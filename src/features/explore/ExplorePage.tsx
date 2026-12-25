import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { MusicKey } from '@/core/theory/scales'
import { CircleOfFifths } from '@/features/notation'
import { playMusic, useStopMusicOnLeave } from '@/features/instrument'
import { Card, Page } from '@/ui'
import { EXPLORE_TEXT } from './exploreText'
import { KeyExplorer } from './KeyExplorer'
import { homeChordNotesOf } from './keyNotes'

export const ExplorePage = () => {
  const t = useTranslate()
  useStopMusicOnLeave()

  const [musicKey, setMusicKey] = useState<MusicKey>({ root: 'C', mode: 'major' })

  const pick = (next: MusicKey) => {
    setMusicKey(next)
    playMusic([homeChordNotesOf(next)])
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
