import { MARK_COLORS, type KeyMark } from './keyMarks'

interface MarkDotProps {
  readonly mark: KeyMark
}

export const MarkDot = ({ mark }: MarkDotProps) => (
  <span
    data-dot
    className={`grid h-6 min-w-6 place-items-center rounded-full px-0.5 font-mono text-[13px] leading-none font-bold text-white shadow-md ${MARK_COLORS[mark.tone]}`}
  >
    {mark.label}
  </span>
)
