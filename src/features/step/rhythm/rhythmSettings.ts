import { z } from 'zod'
import { createPersistedStore } from '@/core/state/persistedStore'
import { useStore } from '@/core/state/store'

const settingsSchema = z.object({
  /** Added to the speed a rhythm suggests, so "slower" carries over to the next one. */
  bpmChange: z.number(),
  showsBar: z.boolean(),
})

const settingsStore = createPersistedStore('rhythm', settingsSchema, { bpmChange: 0, showsBar: true })

const MIN_BPM = 40
const MAX_BPM = 160
export const BPM_STEP = 5

const clampBpm = (bpm: number) => Math.max(MIN_BPM, Math.min(MAX_BPM, bpm))

export const useRhythmSettings = (suggestedBpm: number) => {
  const { bpmChange, showsBar } = useStore(settingsStore)
  return { bpm: clampBpm(suggestedBpm + bpmChange), showsBar }
}

export const chooseBpm = (suggestedBpm: number, bpm: number) =>
  settingsStore.update((settings) => ({ ...settings, bpmChange: clampBpm(bpm) - suggestedBpm }))

export const toggleBar = () => settingsStore.update((settings) => ({ ...settings, showsBar: !settings.showsBar }))
