import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { VIEWS, type ViewId } from './useView'

const PAGES: Text = { en: 'Pages', vi: 'Các trang' }

interface ViewTabsProps {
  readonly view: ViewId
}

export const ViewTabs = ({ view }: ViewTabsProps) => {
  const t = useTranslate()

  return (
    <nav aria-label={t(PAGES)} className="flex gap-0.5 rounded-xl border border-line bg-bg/80 p-1">
      {VIEWS.map(({ id, title }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === view ? 'page' : undefined}
          className="rounded-lg px-2.5 py-1.5 text-sm font-semibold whitespace-nowrap text-muted transition hover:text-ink aria-[current=page]:bg-raised aria-[current=page]:text-ink aria-[current=page]:ring-1 aria-[current=page]:ring-line max-sm:flex-1 max-sm:text-center lg:px-4"
        >
          {t(title)}
        </a>
      ))}
    </nav>
  )
}
