import type { Text } from '@/core/i18n/text'

const WHOLE_STEP = 2

/** English counts half steps. Vietnamese counts "cung" (whole steps): 3 half steps are 1½ cung. */
export const gapLabel = (halfSteps: number): Text => {
  const wholes = Math.floor(halfSteps / WHOLE_STEP)
  const vi = `${wholes > 0 ? wholes : ''}${halfSteps % WHOLE_STEP === 1 ? '½' : ''}`
  if (halfSteps === 1) return { en: 'H', vi }
  return { en: halfSteps === WHOLE_STEP ? 'W' : String(halfSteps), vi }
}

export const gapLegend = (sizes: readonly number[]): Text => ({
  en: [
    ...(sizes.includes(1) ? ['H = half step'] : []),
    ...(sizes.includes(WHOLE_STEP) ? ['W = whole step'] : []),
    ...(sizes.some((size) => size > WHOLE_STEP) ? ['numbers = half steps'] : []),
  ].join(', '),
  vi: 'Đơn vị là cung: ½ = nửa cung, 1 = một cung (hai nửa cung)',
})

export const rulerLabel = (names: string, sizes: readonly number[]): Text => ({
  en: `${names}. Half steps between: ${sizes.join(', ')}`,
  vi: `${names}. Số nửa cung ở giữa: ${sizes.join(', ')}`,
})
