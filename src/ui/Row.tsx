import type { ReactNode } from 'react'

interface RowProps {
  readonly children: ReactNode
}

/** Controls side by side; they wrap when there is no room. */
export const Row = ({ children }: RowProps) => <div className="flex flex-wrap items-center gap-3">{children}</div>
