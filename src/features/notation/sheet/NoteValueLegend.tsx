import type { ReactNode } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { NOTE_VALUES } from '@/core/theory/rhythm'
import { NoteValueIcon, RestIcon } from './NoteValueIcon'

const LABEL: Text = { en: 'Kinds of notes', vi: 'Các loại nốt' }
const REST: Text = { en: 'Rest', vi: 'Dấu lặng' }
const SILENCE: Text = { en: 'silence', vi: 'im lặng' }

interface LegendItemProps {
  readonly icon: ReactNode
  readonly name: string
  readonly meaning: string
  readonly isNow: boolean
}

const LegendItem = ({ icon, name, meaning, isNow }: LegendItemProps) => (
  <li className={`flex items-center gap-1.5 text-[15px] leading-tight ${isNow ? 'text-felt' : ''}`}>
    {icon}
    <span>
      <b className="block">{name}</b>
      <span className={isNow ? '' : 'text-muted'}>{meaning}</span>
    </span>
  </li>
)

interface NoteValueLegendProps {
  /** Lengths in eighth notes. Others are left out. */
  readonly lengths: readonly number[]
  readonly hasRest?: boolean
  /** Length of the note that is sounding. */
  readonly nowEighths?: number | undefined
}

export const NoteValueLegend = ({ lengths, hasRest = false, nowEighths }: NoteValueLegendProps) => {
  const t = useTranslate()

  return (
    <ul aria-label={t(LABEL)} className="flex flex-wrap gap-x-5 gap-y-2">
      {NOTE_VALUES.filter(({ eighths }) => lengths.includes(eighths)).map(({ eighths, name, beats }) => (
        <LegendItem
          key={eighths}
          icon={<NoteValueIcon eighths={eighths} />}
          name={t(name)}
          meaning={t(beats)}
          isNow={eighths === nowEighths}
        />
      ))}
      {hasRest && <LegendItem icon={<RestIcon />} name={t(REST)} meaning={t(SILENCE)} isNow={false} />}
    </ul>
  )
}
