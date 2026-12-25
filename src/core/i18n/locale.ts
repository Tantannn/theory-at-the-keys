import { z } from 'zod'
import { createPersistedStore } from '../state/persistedStore'
import { useStore } from '../state/store'
import { LOCALES, textIn, type Locale, type Text } from './text'

const localeSchema = z.enum(LOCALES.map(({ id }) => id))

/** For a first visit, whatever the browser's language. index.html is written in it too. */
const DEFAULT_LOCALE: Locale = 'vi'

const localeStore = createPersistedStore<Locale>('locale', localeSchema, DEFAULT_LOCALE)

export const setLocale = (locale: Locale) => localeStore.update(() => locale)
export const useLocale = () => useStore(localeStore)

/** `const t = useTranslate()`, then `t(TEXT.hearIt)`. */
export const useTranslate = () => {
  const locale = useLocale()
  return (text: Text) => textIn(locale, text)
}
