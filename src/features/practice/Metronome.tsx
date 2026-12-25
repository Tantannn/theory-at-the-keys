import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { BeatLights, useMetronome } from '@/features/instrument'
import { Button, Card, Choice } from '@/ui'

const TEXT = {
  title: { en: 'Metronome', vi: 'Máy đếm nhịp' },
  advice: {
    en: 'Start slow enough to play without mistakes, then go up 5 at a time.',
    vi: 'Bắt đầu đủ chậm để chơi không sai, rồi tăng mỗi lần 5.',
  },
  bpm: { en: 'beats per minute', vi: 'phách mỗi phút' },
  slower: { en: '5 slower', vi: 'Chậm hơn 5' },
  faster: { en: '5 faster', vi: 'Nhanh hơn 5' },
  meter: { en: 'Beats in a bar', vi: 'Số phách mỗi ô nhịp' },
  start: { en: 'Start', vi: 'Bắt đầu' },
  stop: { en: 'Stop', vi: 'Dừng' },
} as const satisfies Record<string, Text>
const BPM = { min: 40, max: 200, step: 5 } as const
const METERS = [2, 3, 4, 6].map((beats) => ({ value: beats, name: String(beats) }))

const clampBpm = (bpm: number) => Math.max(BPM.min, Math.min(BPM.max, bpm))

/** Keeps clicking while you play the piano or guitar below it. */
export const Metronome = () => {
  const t = useTranslate()
  const { isOn, beat, start, stop } = useMetronome()

  const [bpm, setBpm] = useState(80)
  const [beatsPerBar, setBeatsPerBar] = useState(4)

  const change = (next: { bpm?: number; beatsPerBar?: number }) => {
    const options = { bpm: clampBpm(next.bpm ?? bpm), beatsPerBar: next.beatsPerBar ?? beatsPerBar }
    setBpm(options.bpm)
    setBeatsPerBar(options.beatsPerBar)
    if (isOn) start(options)
  }

  return (
    <Card className="flex flex-col gap-4 p-5 sm:p-6">
      <h2 className="text-[clamp(24px,3vw,32px)]">{t(TEXT.title)}</h2>
      <p>{t(TEXT.advice)}</p>
      <p>
        <span className="font-mono text-5xl font-bold tabular-nums">{bpm}</span> {t(TEXT.bpm)}
      </p>
      <div className="flex items-center gap-3">
        <Button aria-label={t(TEXT.slower)} onClick={() => change({ bpm: bpm - BPM.step })}>
          −5
        </Button>
        <input
          type="range"
          aria-label={t(TEXT.bpm)}
          min={BPM.min}
          max={BPM.max}
          value={bpm}
          className="h-11 min-w-0 flex-1 accent-felt"
          onChange={(event) => change({ bpm: Number(event.target.value) })}
        />
        <Button aria-label={t(TEXT.faster)} onClick={() => change({ bpm: bpm + BPM.step })}>
          +5
        </Button>
      </div>
      <Choice label={t(TEXT.meter)} value={beatsPerBar} options={METERS} onChange={(beats) => change({ beatsPerBar: beats })} />
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="primary" onClick={() => (isOn ? stop() : start({ bpm, beatsPerBar }))}>
          {t(isOn ? TEXT.stop : TEXT.start)}
        </Button>
        <BeatLights beatsPerBar={beatsPerBar} beat={beat} />
      </div>
    </Card>
  )
}
