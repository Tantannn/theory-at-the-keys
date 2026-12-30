import type { Text } from '@/core/i18n/text'

export const EXPLORE_TEXT = {
  pickKey: {
    en: 'Pick a key. Outer ring major, inner ring minor. Keys side by side differ by one sharp or flat.',
    vi: 'Chọn một giọng. Vòng ngoài là trưởng, vòng trong là thứ. Hai giọng cạnh nhau chỉ hơn kém một dấu thăng hoặc giáng.',
  },
  hearScale: { en: 'Hear the scale', vi: 'Nghe gam' },
  chordsInKey: { en: 'Chords in this key', vi: 'Các hợp âm trong giọng này' },
  minorFive: {
    en: 'V is shown as major, using the raised seventh note.',
    vi: 'V được viết là hợp âm trưởng, dùng bậc 7 đã nâng.',
  },
  progressions: { en: 'Progressions to try', vi: 'Tiến trình hợp âm để thử' },
  whatChord: { en: 'What chord is this?', vi: 'Đây là hợp âm gì?' },
  clearNotes: { en: 'Clear notes', vi: 'Xóa các nốt' },
} as const satisfies Record<string, Text>
