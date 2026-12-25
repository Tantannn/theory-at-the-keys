import { useEffect, useRef, type ReactNode } from 'react'
import { Button } from './Button'

interface DialogProps {
  readonly title: string
  readonly closeLabel: string
  readonly onClose: () => void
  readonly children: ReactNode
}

/** Native dialog: the browser traps focus, closes on Escape and gives focus back. Mount it to open it. */
export const Dialog = ({ title, closeLabel, onClose, children }: DialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      className="m-auto w-[min(28rem,calc(100vw-2rem))] animate-rise rounded-2xl border border-line bg-panel p-6 text-ink shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
      onCancel={onClose}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg">{title}</h2>
        <Button aria-label={closeLabel} onClick={onClose}>
          ✕
        </Button>
      </div>
      {children}
    </dialog>
  )
}
