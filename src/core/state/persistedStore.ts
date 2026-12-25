import type { z } from 'zod'
import { createStore, type Store } from './store'

const KEY_PREFIX = 'theory-at-the-keys:'

interface SavedStore {
  readonly read: () => unknown
  /** Check a value from a backup. Returns how to use it, or null when it does not fit. */
  readonly prepare: (value: unknown) => (() => void) | null
}

interface PersistOptions<T> {
  /** What to keep when another tab saves. Left out = take everything from the other tab. */
  readonly mergeFromOtherTab?: (mine: T, theirs: T) => T
}

/** Every saved store by name, for backups. */
export const savedStores = new Map<string, SavedStore>()

const readSaved = <T>(key: string, schema: z.ZodType<T>, fallback: T): T => {
  try {
    const parsed = schema.safeParse(JSON.parse(localStorage.getItem(key) ?? 'null'))
    return parsed.success ? parsed.data : fallback
  } catch {
    return fallback // storage blocked or corrupt JSON: start fresh
  }
}

/** A store kept in this browser. Changing a schema's shape needs a new `name`, or old data is dropped. */
export const createPersistedStore = <T>(
  name: string,
  schema: z.ZodType<T>,
  fallback: T,
  { mergeFromOtherTab = (_, theirs) => theirs }: PersistOptions<T> = {},
): Store<T> => {
  const key = KEY_PREFIX + name
  const store = createStore(readSaved(key, schema, fallback))
  let isReceiving = false

  store.subscribe(() => {
    if (isReceiving) return
    try {
      localStorage.setItem(key, JSON.stringify(store.get()))
    } catch {
      // Private mode or full storage: progress lasts for this visit only.
    }
  })
  // Without this, two open tabs would overwrite each other's progress. Lives as long as the page.
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (event) => {
      if (event.key !== key && event.key !== null) return
      isReceiving = true
      store.update((mine) => mergeFromOtherTab(mine, readSaved(key, schema, fallback)))
      isReceiving = false
    })
  }
  savedStores.set(name, {
    read: store.get,
    prepare: (value) => {
      const parsed = schema.safeParse(value)
      return parsed.success ? () => store.update(() => parsed.data) : null
    },
  })
  return store
}
