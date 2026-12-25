import { z } from 'zod'
import { createPersistedStore } from '../state/persistedStore'
import { useStore } from '../state/store'
import { LOCALES, textIn, type Locale, type Text } from './text'

const localeSchema = z.enum(LOCALES.map(({ id }) => id))

const browserLocale = (): Locale => {
  const language = localeSchema.safeParse(globalThis.navigator.language.slice(0, 2))
  return language.success ? language.data : 'en'
}

const localeStore = createPersistedStore<Locale>('locale', localeSchema, browserLocale())

export const setLocale = (locale: Locale) => localeStore.update(() => locale)
export const useLocale = () => useStore(localeStore)

/** `const t = useTranslate()`, then `t(TEXT.hearIt)`. */
export const useTranslate = () => {
  const locale = useLocale()
  return (text: Text) => textIn(locale, text)
}
