import type { Text } from '@/core/i18n/text'
import type { Mode } from '@/core/theory/scales'

interface Progression {
  readonly romans: string
  readonly heardIn: Text
}

export const PROGRESSIONS: Record<Mode, readonly Progression[]> = {
  major: [
    { romans: 'I V vi IV', heardIn: { en: 'Pop songs', vi: 'Nhạc pop' } },
    { romans: 'I vi IV V', heardIn: { en: '1950s ballads', vi: 'Ballad thập niên 1950' } },
    { romans: 'ii V I', heardIn: { en: 'Jazz endings', vi: 'Câu kết trong jazz' } },
    { romans: 'I IV V I', heardIn: { en: 'Folk and hymns', vi: 'Dân ca và thánh ca' } },
  ],
  minor: [
    { romans: 'i VI III VII', heardIn: { en: 'Dramatic pop', vi: 'Pop kịch tính' } },
    { romans: 'i iv V i', heardIn: { en: 'Classical minor', vi: 'Nhạc cổ điển giọng thứ' } },
    { romans: 'i VII VI V', heardIn: { en: 'Flamenco descent', vi: 'Tuyến đi xuống kiểu flamenco' } },
  ],
}
