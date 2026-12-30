import type { Text } from '@/core/i18n/text'

export type TapResult = 'hit' | 'early' | 'late' | 'missed'

export interface JudgedTap {
  /** With the steady delay taken out, on the same clock as the notes. */
  readonly ms: number
  readonly result: Exclude<TapResult, 'missed'> | 'extra'
}

export interface TapJudgement {
  /** One per note to tap. */
  readonly results: readonly TapResult[]
  /** Milliseconds from the right moment, per note: minus = early, plus = late, null = missed. */
  readonly offsets: readonly (number | null)[]
  readonly taps: readonly JudgedTap[]
  readonly extraTaps: number
  readonly isPassed: boolean
}

const ON_TIME_MS = 100
const COUNTS_AS_THIS_NOTE_MS = 170
/** Between far-apart notes a wilder tap can still only mean one of them. */
const WIDEST_WINDOW_MS = 300
/** Bluetooth speakers and touch screens delay everything by the same amount. That isn't the player's fault. */
const MAX_LAG_MS = 120
const HITS_TO_PASS = 0.75

const median = (values: readonly number[]) => values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)] ?? 0

const closestTo = (target: number, taps: readonly number[]) =>
  taps.reduce<number | null>(
    (best, tap) => (best === null || Math.abs(tap - target) < Math.abs(best - target) ? tap : best),
    null,
  )

const steadyLag = (noteTimes: readonly number[], taps: readonly number[]) => {
  const offsets = noteTimes.flatMap((time) => {
    const tap = closestTo(time, taps)
    return tap !== null && Math.abs(tap - time) <= COUNTS_AS_THIS_NOTE_MS ? [tap - time] : []
  })
  return Math.max(-MAX_LAG_MS, Math.min(MAX_LAG_MS, median(offsets)))
}

/** Up to halfway to the next note, so a tap never counts for the wrong one. */
const windowFor = (noteTimes: readonly number[]) => {
  const gaps = noteTimes.slice(1).map((time, i) => time - (noteTimes[i] ?? time))
  return Math.max(COUNTS_AS_THIS_NOTE_MS, Math.min(WIDEST_WINDOW_MS, ...gaps.map((gap) => gap / 2)))
}

const resultOfTap = (offset: number) => {
  if (Math.abs(offset) <= ON_TIME_MS) return 'hit'
  return offset < 0 ? 'early' : 'late'
}

/** Compare taps with the notes, in milliseconds on one clock. */
export const judgeTaps = (noteTimes: readonly number[], taps: readonly number[]): TapJudgement => {
  const lag = steadyLag(noteTimes, taps)
  const reach = windowFor(noteTimes)
  const unused = new Set(taps)
  const taken: JudgedTap[] = []
  const offsets = noteTimes.map((time) => {
    const tap = closestTo(time + lag, [...unused])
    if (tap === null || Math.abs(tap - time - lag) > reach) return null
    unused.delete(tap)
    const offset = Math.round(tap - time - lag)
    taken.push({ ms: tap - lag, result: resultOfTap(offset) })
    return offset
  })
  const results = offsets.map((offset): TapResult => (offset === null ? 'missed' : resultOfTap(offset)))
  const hits = results.filter((result) => result === 'hit').length
  return {
    results,
    offsets,
    taps: [...taken, ...[...unused].map((tap) => ({ ms: tap - lag, result: 'extra' as const }))],
    extraTaps: unused.size,
    isPassed: unused.size === 0 && !results.includes('missed') && hits >= results.length * HITS_TO_PASS,
  }
}

export const describeMistakes = ({ results, extraTaps }: TapJudgement): Text => {
  const count = (kind: TapResult) => results.filter((result) => result === kind).length
  const facts = [
    { n: count('missed'), en: 'missed', vi: 'nốt bị bỏ lỡ' },
    { n: extraTaps, en: 'extra', vi: 'lần gõ thừa' },
    { n: count('early'), en: 'early', vi: 'nốt gõ sớm' },
    { n: count('late'), en: 'late', vi: 'nốt gõ trễ' },
  ].filter(({ n }) => n > 0)
  return {
    en: `${count('hit')} of ${results.length} on time: ${facts.map(({ n, en }) => `${n} ${en}`).join(', ')}. Try again.`,
    vi: `Đúng nhịp ${count('hit')}/${results.length}: ${facts.map(({ n, vi }) => `${n} ${vi}`).join(', ')}. Thử lại nhé.`,
  }
}

/** What to print above a note: '−130' early, '+90' late, '✗' missed. */
export const captionFor = (offset: number | null) => {
  if (offset === null) return '✗'
  if (offset === 0) return '0'
  return offset < 0 ? `−${-offset}` : `+${offset}`
}
