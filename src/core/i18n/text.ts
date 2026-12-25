export const LOCALES = [
  { id: 'en', name: 'English' },
  { id: 'vi', name: 'Tiếng Việt' },
] as const

export type Locale = (typeof LOCALES)[number]['id']
export type Translated = Readonly<Record<Locale, string>>
/** A plain string reads the same in every language, like "G7" or "I V vi IV". */
export type Text = string | Translated

export const textIn = (locale: Locale, text: Text) => (typeof text === 'string' ? text : text[locale])
