import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'

const TITLE: Text = { en: 'What do I, V, vi mean?', vi: 'I, V, vi nghĩa là gì?' }
const FACTS: readonly { readonly sign: string; readonly meaning: Text }[] = [
  {
    sign: 'I IV V',
    meaning: {
      en: 'Capitals: major chords. The number is the scale note the chord starts on, so V starts on the 5th.',
      vi: 'Chữ hoa: hợp âm trưởng. Con số là nốt của gam mà hợp âm bắt đầu, nên V bắt đầu từ nốt thứ 5.',
    },
  },
  {
    sign: 'ii iii vi',
    meaning: { en: 'Small letters: minor chords. vi starts on the 6th.', vi: 'Chữ thường: hợp âm thứ. vi bắt đầu từ nốt thứ 6.' },
  },
  {
    sign: 'vii°',
    meaning: { en: 'Small with a circle: a diminished chord.', vi: 'Chữ thường có vòng tròn: hợp âm giảm.' },
  },
  {
    sign: 'I V vi IV',
    meaning: {
      en: 'In C: C G Am F. In G: G D Em C. Same numbers, any key.',
      vi: 'Giọng C: C G Am F. Giọng G: G D Em C. Cùng bộ số, giọng nào cũng dùng được.',
    },
  },
]

export const RomanNumeralHelp = () => {
  const t = useTranslate()

  return (
    <details className="rounded-xl border border-line bg-raised px-4 py-2.5">
      <summary className="cursor-pointer font-bold">{t(TITLE)}</summary>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[15px]">
        {FACTS.map(({ sign, meaning }) => (
          <div key={sign} className="contents">
            <dt className="font-bold whitespace-nowrap">{sign}</dt>
            <dd>{t(meaning)}</dd>
          </div>
        ))}
      </dl>
    </details>
  )
}
