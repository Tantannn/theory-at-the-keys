interface NoteValueIconProps {
  readonly eighths: number
}

/** One note as it looks on a sheet: hollow from two beats up, a stem below four, a flag on an eighth, two on a sixteenth, a dot for +½. */
export const NoteValueIcon = ({ eighths }: NoteValueIconProps) => (
  <svg aria-hidden viewBox="0 0 28 40" className="h-9 w-6.5 fill-none stroke-current">
    <ellipse
      cx="10"
      cy="32"
      rx="5.6"
      ry="4"
      transform="rotate(-20 10 32)"
      strokeWidth="2"
      className={eighths < 4 ? 'fill-current' : ''}
    />
    {eighths < 8 && <path d="M15.4 30.5V5" strokeWidth="1.8" />}
    {eighths < 2 && <path d="M15.4 5c1 6 8 7 6 16" strokeWidth="2.4" />}
    {eighths < 1 && <path d="M15.4 12c1 6 8 7 6 14" strokeWidth="2.4" />}
    {eighths % 1.5 === 0 && <circle cx="21" cy="31" r="1.9" className="fill-current stroke-none" />}
  </svg>
)

/** A quarter rest, standing for silence of any length. */
export const RestIcon = () => (
  <svg aria-hidden viewBox="0 0 28 40" className="h-9 w-6.5 fill-none stroke-current">
    <path d="M11 6l6 8q-6 5 1 12q-8-3-5 6" strokeWidth="2.8" strokeLinejoin="round" />
  </svg>
)
