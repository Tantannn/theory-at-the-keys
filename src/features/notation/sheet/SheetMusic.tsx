import { lazy, Suspense } from 'react'
import { Panel } from '@/ui'
import type { SheetMusicProps } from './DrawnSheet'

/** abcjs is large, so it loads with the first sheet someone opens. */
const DrawnSheet = lazy(async () => ({ default: (await import('./DrawnSheet')).DrawnSheet }))

export const SheetMusic = (props: SheetMusicProps) => (
  <Suspense
    fallback={
      <Panel>
        <div className="h-20" />
      </Panel>
    }
  >
    <DrawnSheet {...props} />
  </Suspense>
)
