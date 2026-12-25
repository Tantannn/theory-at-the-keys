import type { z } from 'zod'
import { createStore, type Store } from './store'

const KEY_PREFIX = 'theory-at-the-keys:'

const readSaved = <T>(key: string, schema: z.ZodType<T>, fallback: T): T => {
  try {
    const parsed = schema.safeParse(JSON.parse(localStorage.getItem(key) ?? 'null'))
    return parsed.success ? parsed.data : fallback
  } catch {
    return fallback // storage blocked or corrupt JSON: start fresh
  }
}

/** A store kept in this browser. Changing a schema's shape needs a new `name`, or old data is dropped. */
export const createPersistedStore = <T>(name: string, schema: z.ZodType<T>, fallback: T): Store<T> => {
  const key = KEY_PREFIX + name
  const store = createStore(readSaved(key, schema, fallback))
  store.subscribe(() => {
    try {
      localStorage.setItem(key, JSON.stringify(store.get()))
    } catch {
      // Private mode or full storage: progress lasts for this visit only.
    }
  })
  return store
}
