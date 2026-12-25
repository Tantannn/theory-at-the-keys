import { InstrumentSwitch, MidiControl, useInstrument } from '@/features/instrument'
import { LanguageSwitch } from './LanguageSwitch'
import type { ViewId } from './useView'
import { ViewTabs } from './ViewTabs'

const Logo = () => (
  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-linear-to-br from-felt to-felt-deep text-on-felt shadow-lg ring-1 shadow-felt/25 ring-line">
    <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-none stroke-current">
      <rect x="2" y="4" width="20" height="16" rx="2.5" strokeWidth="1.8" />
      <path d="M8 4v10M12 4v10M16 4v10" strokeWidth="1.8" />
      <path d="M6.2 4h3.2v7H6.2zM14.6 4h3.2v7h-3.2z" className="fill-current stroke-none" />
    </svg>
  </span>
)

interface AppHeaderProps {
  readonly appName: string
  readonly view: ViewId
}

/** One row, or two on a phone held upright: the pages then get a row of their own. */
export const AppHeader = ({ appName, view }: AppHeaderProps) => {
  const instrument = useInstrument()

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line bg-panel/90 px-3 py-2 sm:flex-nowrap lg:px-6">
      <div className="flex min-w-0 items-center gap-2.5 max-[24rem]:sr-only">
        <Logo />
        <h1 className="sr-only text-[15px] whitespace-nowrap lg:not-sr-only">{appName}</h1>
      </div>
      <div className="order-last w-full sm:order-none sm:w-auto">
        <ViewTabs view={view} />
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2">
        <LanguageSwitch />
        <InstrumentSwitch />
        {instrument === 'piano' && <MidiControl />}
      </div>
    </header>
  )
}
