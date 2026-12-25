import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { Choice } from '@/ui'
import { INSTRUMENTS, useInstrument, type Instrument } from './instrumentStore'
import { chooseInstrument } from './playing/engine'

const LABEL: Text = { en: 'Instrument', vi: 'Nhạc cụ' }
const NAMES: Record<Instrument, string> = { piano: 'Piano', guitar: 'Guitar' }
const OPTIONS = INSTRUMENTS.map((value) => ({ value, name: NAMES[value] }))

export const InstrumentSwitch = () => {
  const t = useTranslate()

  return <Choice label={t(LABEL)} labelStyle="hidden" value={useInstrument()} options={OPTIONS} onChange={chooseInstrument} />
}
