import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { Panel } from '@/ui'

const SHAPES = [
  {
    id: 'good',
    arm: 'M206 54L132 52Q104 32 84 50Q70 62 70 88',
    name: { en: 'Curved fingers, level wrist', vi: 'Ngón cong, cổ tay ngang' },
    color: 'stroke-good',
    textColor: 'text-good',
    sign: '✓',
  },
  {
    id: 'bad',
    arm: 'M206 74L136 104Q112 74 90 80L42 87',
    name: { en: 'Flat fingers, dropped wrist', vi: 'Ngón duỗi thẳng, cổ tay sụp' },
    color: 'stroke-bad',
    textColor: 'text-bad',
    sign: '✗',
  },
] as const satisfies readonly { readonly name: Text; readonly [key: string]: unknown }[]

/** The hand from the side: forearm on the right, fingertip on the key. */
export const HandShape = () => {
  const t = useTranslate()

  return (
    <Panel>
      <div className="grid grid-cols-2 gap-3 text-center">
        {SHAPES.map(({ id, arm, name, color, textColor, sign }) => (
          <figure key={id}>
            <svg aria-hidden viewBox="0 0 216 130" className="mx-auto block w-full max-w-64 fill-none">
              <path d="M8 97H118V118H8Z" className="fill-ink/85" />
              <path d={arm} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" className={color} />
            </svg>
            <figcaption className={`text-sm font-semibold ${textColor}`}>
              {sign} {t(name)}
            </figcaption>
          </figure>
        ))}
      </div>
    </Panel>
  )
}
