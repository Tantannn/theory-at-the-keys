import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { itemAt } from '@/core/listUtils'
import { stopMusic, useInstrument, useStopMusicOnLeave } from '@/features/instrument'
import { Choice, Page } from '@/ui'
import { DRILLS, type Drill } from './drills'
import { Metronome } from './Metronome'
import { DrillView } from './DrillView'

const DRILL_PICKER: Text = { en: 'What to practice', vi: 'Chọn nội dung luyện tập' }

const METRONOME: Text = { en: 'Metronome', vi: 'Máy đếm nhịp' }

export const PracticePage = () => {
  const t = useTranslate()
  const instrument = useInstrument()
  useStopMusicOnLeave()

  /** null = the metronome */
  const [drill, setDrill] = useState<Drill | null>(() => itemAt(DRILLS, 0))

  const open = (next: Drill | null) => {
    stopMusic()
    setDrill(next)
  }

  return (
    <Page>
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <Choice
          label={t(DRILL_PICKER)}
          labelStyle="hidden"
          value={drill}
          options={[...DRILLS.map((value) => ({ value, name: t(value.title) })), { value: null, name: t(METRONOME) }]}
          onChange={open}
        />
        {drill ? <DrillView key={`${instrument}/${drill.id}`} drill={drill} instrument={instrument} /> : <Metronome />}
      </div>
    </Page>
  )
}
