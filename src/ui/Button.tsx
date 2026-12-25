import type { ComponentProps } from 'react'

const VARIANTS = {
  primary:
    'min-h-11 rounded-xl bg-linear-to-r from-felt to-felt-deep px-5 py-2 font-bold text-on-felt shadow-lg shadow-felt/25 transition hover:brightness-110 active:scale-[0.98]',
  outline:
    'min-h-11 rounded-xl border border-line bg-raised px-4 py-2 font-semibold transition hover:bg-raised-more aria-pressed:border-felt/50 aria-pressed:bg-felt/20 aria-pressed:text-felt-soft',
  /** Picks one of a group, inside `Choice`. */
  segment:
    'shrink-0 rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-muted transition hover:text-ink aria-pressed:bg-felt/20 aria-pressed:text-felt-soft aria-pressed:ring-1 aria-pressed:ring-felt/40 pointer-coarse:py-2',
  /** No look of its own: piano keys, list rows, circle spots. */
  bare: '',
} as const

interface ButtonProps extends ComponentProps<'button'> {
  readonly variant?: keyof typeof VARIANTS
}

export const Button = ({ variant = 'outline', className = '', type = 'button', ...rest }: ButtonProps) => (
  <button type={type} className={`${VARIANTS[variant]} ${className}`} {...rest} />
)
