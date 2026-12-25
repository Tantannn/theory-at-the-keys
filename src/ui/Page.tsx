import type { ReactNode } from 'react'

interface PageProps {
  readonly children: ReactNode
}

/** Scrolls by itself. The gutter is always there, so nothing shifts when a scrollbar appears. */
export const Page = ({ children }: PageProps) => (
  <div className="h-full [scrollbar-gutter:stable] overflow-y-auto px-3 py-3 sm:p-5">{children}</div>
)
