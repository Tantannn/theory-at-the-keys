import { z } from 'zod'
import { savedStores } from './persistedStore'

const APP_ID = 'theory-at-the-keys'

const backupSchema = z.object({ app: z.literal(APP_ID), saved: z.record(z.string(), z.unknown()) })

/** Everything this browser remembers, as the text of a file. */
export const writeBackup = () =>
  JSON.stringify({ app: APP_ID, saved: Object.fromEntries([...savedStores].map(([name, { read }]) => [name, read()])) }, null, 2)

const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

/** Returns how to restore the backup, or null when any part is damaged: all or nothing. */
export const readBackup = (text: string): (() => void) | null => {
  const backup = backupSchema.safeParse(parseJson(text))
  if (!backup.success) return null
  const steps = Object.entries(backup.data.saved).flatMap(([name, value]) => {
    const store = savedStores.get(name)
    return store ? [store.prepare(value)] : []
  })
  const ready = steps.filter((step) => step !== null)
  if (ready.length === 0 || ready.length < steps.length) return null
  return () => ready.forEach((restore) => restore())
}
