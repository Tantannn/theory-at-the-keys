import type { Lesson } from '../types'

export const beyondKeys: Lesson = {
  id: 'beyond-keys',
  title: { en: 'Harmony without a home', vi: 'Hòa âm không có điểm tựa' },
  steps: [
    {
      id: 'chords-as-color',
      kind: 'learn',
      title: { en: '[Chords](chord) as color, not direction', vi: '[Hợp âm](chord) là màu sắc, không phải hướng đi' },
      text: {
        en: 'Around 1900 Debussy slid one chord shape up and down with no [V](romanNumeral) to I. The chords belong to no single [key](musicKey). This is called planing.',
        vi: 'Khoảng năm 1900, Debussy di chuyển cả một thế hợp âm lên xuống mà không cần tiến hành từ [V](romanNumeral) về I. Các hợp âm không cùng thuộc một [giọng](musicKey) nào. Kỹ thuật này được gọi là planing (di chuyển hợp âm song song).',
      },
      music: 'C4+E4+G4 D4+F#4+A4 E4+G#4+B4 D4+F#4+A4 Bb3+D4+F4',
      tempoMs: 900,
    },
    {
      id: 'the-whole-tone-scale',
      kind: 'learn',
      title: { en: 'The whole-tone [scale](scale) has no pull at all', vi: '[Gam](scale) toàn cung không có lực hút' },
      text: {
        en: 'Six [whole steps](wholeStep) and no [half steps](halfStep), so no note feels like [home](homeNote). Films use it for dreams.',
        vi: 'Gam này gồm sáu bước [một cung](wholeStep), không có [nửa cung](halfStep) nào, vì vậy không có nốt nào tạo cảm giác như [nốt chủ](homeNote). Phim thường dùng gam này cho những cảnh mơ hồ, huyền ảo.',
      },
      music: 'C4 D4 E4 F#4 G#4 A#4 C5',
      picture: { kind: 'ruler' },
    },
    {
      id: 'stack-fourths',
      kind: 'learn',
      title: { en: '[Quartal](quartal) chords: stack [fourths](fourth) instead of [thirds](third)', vi: '[Hợp âm quãng 4](quartal): chồng [quãng 4](fourth) thay vì [quãng 3](third)' },
      text: {
        en: 'D G C F: open and modern, neither [major](major) nor [minor](minor). Stacked [fifths](fifth), C G D A, are called quintal.',
        vi: 'D G C F: thoáng và hiện đại, không [trưởng](major) cũng không [thứ](minor). Chồng [quãng 5](fifth), C G D A, gọi là hợp âm quãng 5.',
      },
      music: 'D4+G4+C5+F5 E4+A4+D5+G5 C3+G3+D4+A4',
      tempoMs: 1300,
    },
    {
      id: 'play-a-quartal-chord',
      kind: 'play',
      title: { en: 'Build a [quartal](quartal) chord on E, three notes', vi: 'Dựng [hợp âm quãng 4](quartal) từ E, ba nốt' },
      text: { en: 'A perfect [fourth](fourth) is 5 [half steps](halfStep).', vi: '[Quãng 4](fourth) đúng là 5 [nửa cung](halfStep).' },
      want: 'E4+A4+D5',
      home: 'E',
      explain: 'E A D.',
    },
    {
      id: 'two-keys-at-once',
      kind: 'learn',
      title: { en: 'Polytonality: two [keys](musicKey) at once', vi: 'Đa giọng: hai [giọng](musicKey) cùng lúc' },
      text: {
        en: 'C [major](major) below, F♯ major above, each calm alone. Together they bite. Stravinsky made this pair famous in Petrushka.',
        vi: 'C [trưởng](major) ở dưới, F♯ trưởng ở trên, riêng lẻ thì êm. Chơi cùng nhau thì gắt. Stravinsky làm cặp này nổi tiếng trong Petrushka.',
      },
      music: 'C4+E4+G4 F#4+A#4+C#5 C4+E4+G4+F#5+A#5+C#5',
      tempoMs: 1400,
    },
    {
      id: 'what-is-quartal',
      kind: 'quiz',
      title: { en: 'Which [chord](chord) is built from [fourths](fourth)?', vi: '[Hợp âm](chord) nào được dựng từ [quãng 4](fourth)?' },
      answer: 'A D G',
      others: ['A C E', 'A C♯ E'],
      explain: {
        en: 'A to D and D to G are both fourths. The others are ordinary [triads](triad).',
        vi: 'A đến D và D đến G đều là quãng 4. Hai cái kia là [hợp âm ba](triad) thông thường.',
      },
    },
  ],
}
