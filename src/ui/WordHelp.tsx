import { useId, type ReactNode } from 'react'
import { Button } from './Button'

interface WordHelpProps {
  readonly title: string
  readonly help: string
  readonly picture?: ReactNode
  /** The word itself, as it stands in the sentence. */
  readonly children: ReactNode
}

/** A word that explains itself when pressed. Native popover: the browser closes it on Escape or a press elsewhere. */
export const WordHelp = ({ title, help, picture, children }: WordHelpProps) => {
  const id = useId()

  const anchor = `--word${id}`

  return (
    <>
      <Button
        variant="bare"
        className="rounded-sm underline decoration-tone/70 decoration-dotted decoration-2 underline-offset-4 transition-colors hover:text-tone"
        style={{ anchorName: anchor }}
        popoverTarget={id}
      >
        {children}
      </Button>
      <span
        id={id}
        popover="auto"
        role="note"
        className="m-auto w-max max-w-[min(20rem,calc(100vw-1rem))] rounded-xl border border-line bg-raised-more px-4 py-3 text-left text-sm font-normal tracking-normal text-ink shadow-2xl [position-area:bottom] [position-try-fallbacks:flip-block] supports-[position-area:bottom]:inset-auto supports-[position-area:bottom]:m-1.5"
        style={{ positionAnchor: anchor }}
      >
        <strong className="block text-tone">{title}</strong>
        {help}
        {picture && <span className="mt-2.5 block">{picture}</span>}
      </span>
    </>
  )
}
