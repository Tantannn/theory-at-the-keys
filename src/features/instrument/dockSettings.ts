import { z } from 'zod'
import { createPersistedStore } from '@/core/state/persistedStore'

const dockSettingsSchema = z.object({
  shortcuts: z.boolean(),
  noteNames: z.boolean(),
  sustain: z.boolean(),
  /** Folded away on a phone. Wide screens always show the instrument. Missing in older saves. */
  isHidden: z.boolean().default(false),
})

export type DockSettings = z.infer<typeof dockSettingsSchema>

export const dockSettingsStore = createPersistedStore('dock', dockSettingsSchema, {
  shortcuts: true,
  noteNames: true,
  sustain: false,
  isHidden: false,
})
