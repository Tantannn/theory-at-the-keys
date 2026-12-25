import { useEffect } from 'react'
import { useLocale, useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { CoursePage } from '@/features/course'
import { ExplorePage } from '@/features/explore'
import { InstrumentDock } from '@/features/instrument'
import { PracticePage } from '@/features/practice'
import { SongsPage } from '@/features/songs'
import { AppHeader } from './AppHeader'
import { ErrorBoundary } from './ErrorBoundary'
import { openView, useView, type ViewId } from './useView'

const APP_NAME: Text = { en: 'Theory at the keys', vi: 'Nhạc lý trên phím đàn' }

const renderView = (view: ViewId) => {
  switch (view) {
    case 'learn':
      return <CoursePage onFinish={() => openView('practice')} />
    case 'practice':
      return <PracticePage />
    case 'songs':
      return <SongsPage />
    case 'explore':
      return <ExplorePage />
  }
}

export const App = () => {
  const t = useTranslate()
  const locale = useLocale()
  const view = useView()

  const appName = t(APP_NAME)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = appName
  }, [locale, appName])

  return (
    <div className="grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto]">
      <AppHeader appName={appName} view={view} />
      <main key={view} className="min-h-0 overflow-hidden studio-glow">
        <ErrorBoundary>{renderView(view)}</ErrorBoundary>
      </main>
      <InstrumentDock />
    </div>
  )
}
