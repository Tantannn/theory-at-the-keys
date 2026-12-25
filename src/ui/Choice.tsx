import { Button } from './Button'

interface ChoiceOption<T> {
  readonly value: T
  readonly name: string
  /** Read aloud when `name` is an abbreviation. */
  readonly fullName?: string
}

interface ChoiceProps<T> {
  readonly label: string
  /** 'hidden' = only for screen readers, when the options explain themselves. */
  readonly labelStyle?: 'visible' | 'hidden'
  readonly value: T
  readonly options: readonly ChoiceOption<T>[]
  readonly onChange: (value: T) => void
}

/** Pick one. Buttons, not a dropdown: a focused <select> would swallow the letter keys that play notes. */
export const Choice = <T,>({ label, labelStyle = 'visible', value, options, onChange }: ChoiceProps<T>) => (
  <div role="group" aria-label={label} className="flex max-w-full min-w-0 items-center gap-2">
    {labelStyle === 'visible' && (
      <span aria-hidden className="text-sm text-muted">
        {label}
      </span>
    )}
    <div className="flex min-w-0 [scrollbar-width:none] gap-1 overflow-x-auto rounded-xl border border-line bg-bg/80 p-1 sm:flex-wrap">
      {options.map((option) => (
        <Button
          key={option.name}
          variant="segment"
          aria-label={option.fullName}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.name}
        </Button>
      ))}
    </div>
  </div>
)
