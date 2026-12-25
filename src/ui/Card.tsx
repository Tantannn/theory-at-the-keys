import type { ReactNode } from 'react'

interface CardProps {
  readonly className?: string
  readonly children: ReactNode
}

/** A raised block of page content. `className` is for layout only. */
export const Card = ({ className = '', children }: CardProps) => (
  <section className={`rounded-2xl border border-line bg-panel/90 shadow-2xl shadow-black/40 ${className}`}>{children}</section>
)
