import type { Lesson } from '../types'

export const extendedChords: Lesson = {
  id: 'extended-chords',
  title: { en: '9th, 11th and 13th chords', vi: 'Hợp âm 9, 11 và 13' },
  steps: [
    {
      id: 'keep-stacking-thirds',
      kind: 'learn',
      title: { en: 'Keep stacking [thirds](third) past the [seventh](seventh)', vi: 'Chồng tiếp [quãng 3](third) lên trên [nốt thứ bảy](seventh)' },
      text: {
        en: 'After 1 3 5 7 come 9, 11 and 13. They are the second, fourth and sixth notes one [octave](octave) up. After 13 you are back at the [root](root).',
        vi: 'Sau 1 3 5 7 là 9, 11 và 13. Đó là nốt thứ hai, thứ tư và thứ sáu cao hơn một [quãng 8](octave). Sau 13 là quay lại [nốt gốc](root).',
      },
      music: 'C4 E4 G4 B4 D5 C4+E4+G4+B4+D5',
      home: 'C',
    },
    {
      id: 'three-kinds-of-ninth',
      kind: 'learn',
      title: { en: 'Three ninths, three moods', vi: 'Ba hợp âm 9, ba tâm trạng' },
      text: { en: 'Cmaj9, lush. C9, funky. Cm9, smooth. The [ninth](ninth) is the same D each time, and the [chord](chord) below sets the mood.', vi: 'Cmaj9, đầy đặn. C9, chất funk. Cm9, mượt mà. [Nốt thứ chín](ninth) luôn là D, chính [hợp âm](chord) bên dưới tạo nên tâm trạng.' },
      music: 'C4+E4+G4+B4+D5 C4+E4+G4+Bb4+D5 C4+Eb4+G4+Bb4+D5',
      home: 'C',
      tempoMs: 1500,
    },
    {
      id: 'build-g9',
      kind: 'play',
      title: { en: 'Build G9', vi: 'Dựng hợp âm G9' },
      text: { en: 'G7 is G B D F. Add the [ninth](ninth).', vi: 'G7 là G B D F. Thêm [nốt thứ chín](ninth).' },
      want: 'G3+B3+D4+F4+A4',
      home: 'G',
      explain: 'G B D F A.',
    },
    {
      id: 'elevenths-and-thirteenths',
      kind: 'learn',
      title: { en: 'Cm11 and C13', vi: 'Cm11 và C13' },
      text: {
        en: 'The 11th suits [minor](minor) [chords](chord): over a [major third](majorThird) it clashes, so players raise it to ♯11. The 13th sweetens a [V](romanNumeral) chord.',
        vi: 'Nốt 11 hợp với [hợp âm](chord) [thứ](minor): trên [quãng 3 trưởng](majorThird) nó nghe chỏi, nên người ta nâng thành ♯11. Nốt 13 làm hợp âm [V](romanNumeral) ngọt hơn.',
      },
      music: 'C4+Eb4+G4+Bb4+D5+F5 C4+E4+G4+Bb4+D5+A5',
      home: 'C',
      tempoMs: 1700,
    },
    {
      id: 'which-note-to-leave-out',
      kind: 'quiz',
      title: { en: 'A 13th [chord](chord) has too many notes for your hand. Which one goes first?', vi: '[Hợp âm](chord) 13 quá nhiều nốt cho bàn tay. Bỏ nốt nào trước?' },
      answer: { en: 'The fifth', vi: 'Nốt thứ năm' },
      others: [
        { en: 'The third', vi: 'Nốt thứ ba' },
        { en: 'The seventh', vi: 'Nốt thứ bảy' },
      ],
      explain: { en: '[Third](third) and seventh tell the ear which kind of chord it is. The [fifth](fifth) adds little.', vi: '[Nốt thứ ba](third) và thứ bảy cho tai biết đó là loại hợp âm nào. [Nốt thứ năm](fifth) thêm rất ít.' },
    },
    {
      id: 'c9-or-cadd9',
      kind: 'quiz',
      title: { en: 'What does C9 have that Cadd9 does not?', vi: 'C9 có gì mà Cadd9 không có?' },
      answer: 'B♭',
      others: ['D', 'E'],
      explain: { en: 'A plain 9, 11 or 13 always includes the lowered [seventh](seventh). “Add” means no seventh.', vi: 'Ghi 9, 11 hoặc 13 thì luôn kèm [nốt thứ bảy](seventh) hạ. "Add" nghĩa là không có nốt thứ bảy.' },
    },
  ],
}
