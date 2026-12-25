import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { Button } from '@/ui'
import { BPM_STEP } from './rhythmSettings'

const TEXT = {
  speed: { en: 'Speed in beats per minute', vi: 'Tốc độ, số phách mỗi phút' },
  slower: { en: 'Slower', vi: 'Chậm hơn' },
  faster: { en: 'Faster', vi: 'Nhanh hơn' },
} as const satisfies Record<string, Text>

interface SpeedControlProps {
  readonly bpm: number
  readonly onChange: (bpm: number) => void
}

export const SpeedControl = ({ bpm, onChange }: SpeedControlProps) => {
  const t = useTranslate()

  return (
    <div role="group" aria-label={t(TEXT.speed)} className="flex items-center gap-1 rounded-xl border border-line bg-bg/80 p-1">
      <Button variant="segment" aria-label={t(TEXT.slower)} onClick={() => onChange(bpm - BPM_STEP)}>
        −
      </Button>
      <span aria-live="polite" className="min-w-16 text-center font-mono text-sm font-semibold tabular-nums">
        {bpm} BPM
      </span>
      <Button variant="segment" aria-label={t(TEXT.faster)} onClick={() => onChange(bpm + BPM_STEP)}>
        +
      </Button>
    </div>
  )
}
