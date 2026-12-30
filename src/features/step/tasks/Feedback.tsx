import { MarkedText } from '../terms/MarkedText'

export interface FeedbackMessage {
  readonly tone: 'good' | 'bad'
  /** Translated, may contain marked words. */
  readonly text: string
}

interface FeedbackProps {
  readonly message: FeedbackMessage | null
}

/** Always mounted, so screen readers announce changes and the layout doesn't jump. */
export const Feedback = ({ message }: FeedbackProps) => (
  <p role="status" className={`min-h-[1.55em] max-w-[60ch] font-bold ${message?.tone === 'bad' ? 'text-bad' : 'text-good'}`}>
    {message && <MarkedText text={message.text} />}
  </p>
)
