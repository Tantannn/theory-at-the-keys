import type { Lesson } from '../types'

export const susAdd: Lesson = {
  id: 'sus-add',
  title: { en: 'Sus and add9 chords', vi: 'Hợp âm sus và add9' },
  steps: [
    {
      id: 'sus4-waits',
      kind: 'learn',
      title: { en: '[sus4](sus): the [third](third) is replaced by the [fourth](fourth)', vi: '[sus4](sus): thay [nốt thứ ba](third) bằng [nốt thứ tư](fourth)' },
      text: {
        en: 'Sus means suspended: with no third, the [chord](chord) is not [major](major) or [minor](minor). F hangs over C, then drops to E.',
        vi: 'Sus là viết tắt của suspended (treo): [hợp âm](chord) không có nốt thứ ba, nên không mang tính chất [trưởng](major) hay [thứ](minor). Nốt F lơ lửng phía trên C, rồi hạ xuống E.',
      },
      music: 'C4+F4+G4 C4+E4+G4',
      home: 'C',
      tempoMs: 1200,
    },
    {
      id: 'sus2-is-open',
      kind: 'learn',
      title: { en: '[sus2](sus): the [third](third) is replaced by the [second](second)', vi: '[sus2](sus): thay [nốt thứ ba](third) bằng [nốt thứ hai](second)' },
      text: { en: 'Lighter and more open than sus4. It can stay there without needing to move.', vi: 'Nhẹ và thoáng hơn sus4. Nó có thể đứng yên mà không cần chuyển tiếp.' },
      music: 'C4+D4+G4 C4+E4+G4',
      home: 'C',
      tempoMs: 1200,
    },
    {
      id: 'build-dsus4',
      kind: 'play',
      title: { en: 'Build Dsus4', vi: 'Dựng hợp âm Dsus4' },
      text: { en: 'D [major](major) is D F♯ A. Swap the [third](third) for the [fourth](fourth).', vi: 'D [trưởng](major) là D F♯ A. Đổi [nốt thứ ba](third) thành [nốt thứ tư](fourth).' },
      want: 'D4+G4+A4',
      home: 'D',
      explain: { en: 'D G A. Move G down to F♯ and it settles.', vi: 'D G A. Hạ G xuống F♯ là nghe ổn định lại.' },
    },
    {
      id: 'add9-keeps-the-third',
      kind: 'learn',
      title: { en: 'add9 keeps the [third](third) and adds a sparkle', vi: 'add9 giữ [nốt thứ ba](third) và thêm chút lấp lánh' },
      text: {
        en: 'The [ninth](ninth) is the second, one [octave](octave) up. Cadd9 is C E G plus D. Pop ballads love it.',
        vi: '[Nốt thứ chín](ninth) chính là nốt thứ hai, cao hơn một [quãng 8](octave). Cadd9 là C E G thêm D. Ballad pop rất hay dùng.',
      },
      music: 'C4+E4+G4 C4+E4+G4+D5',
      home: 'C',
      tempoMs: 1200,
    },
    {
      id: 'sus2-or-add9',
      kind: 'quiz',
      title: { en: 'Csus2 and Cadd9 both contain D. What is different?', vi: 'Csus2 và Cadd9 đều có D. Khác nhau ở đâu?' },
      answer: { en: 'Cadd9 still has the third, E', vi: 'Cadd9 vẫn có nốt thứ ba, E' },
      others: [
        { en: 'Csus2 has a seventh', vi: 'Csus2 có nốt thứ bảy' },
        { en: 'Nothing, they are the same', vi: 'Không khác gì, chúng là một' },
      ],
      explain: { en: '[Sus](sus) replaces the [third](third). Add leaves it in place.', vi: '[Sus](sus) thay [nốt thứ ba](third). Add thì giữ nguyên nó.' },
    },
  ],
}
