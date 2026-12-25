import type { Lesson } from '../types'

export const beyondKeys: Lesson = {
  id: 'beyond-keys',
  title: { en: 'Harmony without a home', vi: 'Hòa âm không có nhà' },
  steps: [
    {
      id: 'chords-as-color',
      kind: 'learn',
      title: { en: 'Chords as color, not direction', vi: 'Hợp âm là màu sắc, không phải hướng đi' },
      text: {
        en: 'Around 1900 Debussy slid one chord shape up and down with no V to I. The chords belong to no single key. This is called planing.',
        vi: 'Khoảng năm 1900, Debussy trượt nguyên một thế hợp âm lên xuống mà không có V về I. Các hợp âm không thuộc cùng một giọng nào. Cách này gọi là planing (trượt song song).',
      },
      music: 'C4+E4+G4 D4+F#4+A4 E4+G#4+B4 D4+F#4+A4 Bb3+D4+F4',
      tempoMs: 900,
    },
    {
      id: 'the-whole-tone-scale',
      kind: 'learn',
      title: { en: 'The whole-tone scale has no pull at all', vi: 'Gam toàn cung không có lực hút nào' },
      text: {
        en: 'Six whole steps and no half steps, so no note feels like home. Films use it for dreams.',
        vi: 'Sáu bước một cung, không có nửa cung nào, nên không nốt nào nghe như nhà. Phim hay dùng nó cho cảnh mơ.',
      },
      music: 'C4 D4 E4 F#4 G#4 A#4 C5',
      picture: { kind: 'ruler' },
    },
    {
      id: 'stack-fourths',
      kind: 'learn',
      title: { en: 'Quartal chords: stack fourths instead of thirds', vi: 'Hợp âm quãng 4: chồng quãng 4 thay vì quãng 3' },
      text: {
        en: 'D G C F: open and modern, neither major nor minor. Stacked fifths, C G D A, are called quintal.',
        vi: 'D G C F: thoáng và hiện đại, không trưởng cũng không thứ. Chồng quãng 5, C G D A, gọi là hợp âm quãng 5.',
      },
      music: 'D4+G4+C5+F5 E4+A4+D5+G5 C3+G3+D4+A4',
      tempoMs: 1300,
    },
    {
      id: 'play-a-quartal-chord',
      kind: 'play',
      title: { en: 'Build a quartal chord on E, three notes', vi: 'Dựng hợp âm quãng 4 từ E, ba nốt' },
      text: { en: 'A perfect fourth is 5 half steps.', vi: 'Quãng 4 đúng là 5 nửa cung.' },
      want: 'E4+A4+D5',
      home: 'E',
      explain: 'E A D.',
    },
    {
      id: 'two-keys-at-once',
      kind: 'learn',
      title: { en: 'Polytonality: two keys at once', vi: 'Đa giọng: hai giọng cùng lúc' },
      text: {
        en: 'C major below, F♯ major above, each calm alone. Together they bite. Stravinsky made this pair famous in Petrushka.',
        vi: 'C trưởng ở dưới, F♯ trưởng ở trên, riêng lẻ thì êm. Chơi cùng nhau thì gắt. Stravinsky làm cặp này nổi tiếng trong Petrushka.',
      },
      music: 'C4+E4+G4 F#4+A#4+C#5 C4+E4+G4+F#5+A#5+C#5',
      tempoMs: 1400,
    },
    {
      id: 'what-is-quartal',
      kind: 'quiz',
      title: { en: 'Which chord is built from fourths?', vi: 'Hợp âm nào được dựng từ quãng 4?' },
      answer: 'A D G',
      others: ['A C E', 'A C♯ E'],
      explain: {
        en: 'A to D and D to G are both fourths. The others are ordinary triads.',
        vi: 'A đến D và D đến G đều là quãng 4. Hai cái kia là hợp âm ba thông thường.',
      },
    },
  ],
}
