/** Telex: the key that adds each mark, so "á" came from S. */
const TELEX_MARKS: readonly (readonly [mark: string, code: string])[] = [
  ['\u0301', 'KeyS'],
  ['\u0300', 'KeyF'],
  ['\u0309', 'KeyR'],
  ['\u0303', 'KeyX'],
  ['\u0323', 'KeyJ'],
  ['\u0306', 'KeyW'],
  ['\u031B', 'KeyW'],
]

/** Typing tools re-send letters around the one they changed. */
const RESEND_MS = 30

interface KeyInfo {
  readonly code: string
  readonly key: string
  readonly timeStamp: number
}

const codeOfPlain = (key: string) => {
  if (key === ';') return 'Semicolon'
  return /^[a-z]$/i.test(key) ? `Key${key.toUpperCase()}` : null
}

const codeOfMarked = (key: string) => {
  if (key.toLowerCase() === 'đ') return 'KeyD'
  const [base = '', ...marks] = [...key.normalize('NFD')]
  // Named keys such as "Backspace" are several letters, not one letter with marks.
  if (marks.length === 0 || !marks.every((mark) => /\p{M}/u.test(mark))) return null
  // "â" is typed A A: with no other mark, the letter itself was pressed.
  return TELEX_MARKS.find(([mark]) => marks.includes(mark))?.[1] ?? codeOfPlain(base)
}

/**
 * Which key was pressed. Vietnamese typing tools (UniKey) replace key presses with finished letters
 * that carry no `code`; those are traced back to the Telex key. null = no real key press.
 */
export const createKeyReader = () => {
  let lastMarkedAt = -Infinity
  return ({ code, key, timeStamp }: KeyInfo): string | null => {
    if (code !== '' && code !== 'Unidentified') return code
    const marked = codeOfMarked(key)
    if (marked !== null) {
      lastMarkedAt = timeStamp
      return marked
    }
    return timeStamp - lastMarkedAt < RESEND_MS ? null : codeOfPlain(key)
  }
}
