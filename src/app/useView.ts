import { useSyncExternalStore } from 'react'

export const VIEWS = [
  { id: 'learn', title: { en: 'Learn', vi: 'Học' } },
  { id: 'practice', title: { en: 'Practice', vi: 'Luyện tập' } },
  { id: 'songs', title: { en: 'Songs', vi: 'Bài hát' } },
  { id: 'explore', title: { en: 'Explore', vi: 'Khám phá' } },
] as const

export type ViewId = (typeof VIEWS)[number]['id']

const subscribe = (listener: () => void) => {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

const readView = (): ViewId => VIEWS.find(({ id }) => id === window.location.hash.slice(1))?.id ?? 'learn'

export const openView = (id: ViewId) => {
  window.location.hash = id
}

/** A few flat pages need no router. Move to TanStack Router when a page needs params. */
export const useView = () => useSyncExternalStore(subscribe, readView)
