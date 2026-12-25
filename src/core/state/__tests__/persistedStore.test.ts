// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { readBackup, writeBackup } from '../backup'
import { createPersistedStore, savedStores } from '../persistedStore'

const schema = z.object({ place: z.string(), solved: z.array(z.string()) })
const EMPTY: z.infer<typeof schema> = { place: '', solved: [] }
const KEY = 'theory-at-the-keys:test'

const createTestStore = () =>
  createPersistedStore('test', schema, EMPTY, { mergeFromOtherTab: ({ place }, { solved }) => ({ place, solved }) })

const saveInOtherTab = (value: unknown) => {
  localStorage.setItem(KEY, JSON.stringify(value))
  window.dispatchEvent(new StorageEvent('storage', { key: KEY }))
}

beforeEach(() => {
  localStorage.clear()
  savedStores.clear()
})

describe('createPersistedStore', () => {
  it('reads what was saved, and starts fresh when it is damaged', () => {
    localStorage.setItem(KEY, '{"place":"a","solved":["one"]}')
    expect(createTestStore().get()).toEqual({ place: 'a', solved: ['one'] })
    localStorage.setItem(KEY, '{"place":')
    expect(createTestStore().get()).toBe(EMPTY)
  })

  it('keeps what another tab saved, without losing its own place', () => {
    const store = createTestStore()
    store.update(() => ({ place: 'mine', solved: ['one'] }))
    saveInOtherTab({ place: 'theirs', solved: ['one', 'two'] })
    store.update(({ place, solved }) => ({ place, solved: [...solved, 'three'] }))
    expect(store.get()).toEqual({ place: 'mine', solved: ['one', 'two', 'three'] })
  })

  it('does not write back what it receives', () => {
    createTestStore()
    const setItem = vi.spyOn(Storage.prototype, 'setItem')
    saveInOtherTab({ place: 'theirs', solved: ['one'] })
    expect(setItem).toHaveBeenCalledTimes(1)
    setItem.mockRestore()
  })
})

describe('backup', () => {
  it('brings everything back and saves it', () => {
    const store = createTestStore()
    store.update(() => ({ place: 'a', solved: ['one'] }))
    const text = writeBackup()
    store.update(() => EMPTY)
    readBackup(text)?.()
    expect(store.get()).toEqual({ place: 'a', solved: ['one'] })
    expect(localStorage.getItem(KEY)).toContain('one')
  })

  it('refuses other files and damaged ones', () => {
    createTestStore()
    const withSaved = (saved: unknown) => JSON.stringify({ app: 'theory-at-the-keys', saved })
    const files = ['', 'not json', '{}', withSaved({}), withSaved({ test: { place: 1 } })]
    expect(files.filter((text) => readBackup(text) !== null)).toEqual([])
  })
})
