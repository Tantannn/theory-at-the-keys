import { z } from 'zod'
import { createPersistedStore } from '@/core/state/persistedStore'

const dockSettingsSchema = z.object({ shortcuts: z.boolean(), noteNames: z.boolean(), sustain: z.boolean() })

export type DockSettings = z.infer<typeof dockSettingsSchema>

export const dockSettingsStore = createPersistedStore('dock', dockSettingsSchema, {
  shortcuts: true,
  noteNames: true,
  sustain: false,
})
