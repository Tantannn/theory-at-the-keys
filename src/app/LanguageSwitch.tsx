import { setLocale, useLocale, useTranslate } from '@/core/i18n/locale'
import { LOCALES, type Text } from '@/core/i18n/text'
import { Choice } from '@/ui'

const LABEL: Text = { en: 'Language', vi: 'Ngôn ngữ' }
const OPTIONS = LOCALES.map(({ id, name }) => ({ value: id, name: id.toUpperCase(), fullName: name }))

export const LanguageSwitch = () => {
  const t = useTranslate()

  return <Choice label={t(LABEL)} labelStyle="hidden" value={useLocale()} options={OPTIONS} onChange={setLocale} />
}
