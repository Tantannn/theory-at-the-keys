import type { ReactNode } from 'react'

interface PanelProps {
  readonly children: ReactNode
}

/** A sunken stage for a picture, inside a `Card`. */
export const Panel = ({ children }: PanelProps) => (
  <div className="rounded-xl border border-line bg-bg/70 p-3">{children}</div>
)
