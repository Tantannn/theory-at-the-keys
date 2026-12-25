import type { Lesson } from '../types'

export const intervals: Lesson = {
  id: 'intervals',
  title: { en: 'Intervals', vi: 'Quãng' },
  steps: [
    {
      id: 'an-interval-is-the-distance-between-two',
      kind: 'learn',
      title: {
        en: 'An interval is the distance between two notes',
        vi: 'Quãng là khoảng cách giữa hai nốt',
      },
      text: {
        en: 'Count the letters, including both ends. C to E is C, D, E: a third.',
        vi: 'Đếm chữ cái, tính cả hai đầu. Từ C đến E là C, D, E: quãng 3.',
      },
      music: 'C4 E4 C4+E4',
      home: 'C',
      picture: { kind: 'ruler' },
    },
    {
      id: 'thirds-come-in-two-sizes',
      kind: 'learn',
      title: { en: 'Thirds come in two sizes', vi: 'Quãng 3 có hai cỡ' },
      text: {
        en: 'A major third is 4 half steps. A minor third is 3. That single half step is the difference between a major and a minor sound.',
        vi: 'Quãng 3 trưởng gồm 4 nửa cung. Quãng 3 thứ gồm 3 nửa cung. Chỉ nửa cung đó làm nên khác biệt giữa âm sắc trưởng và thứ.',
      },
      music: 'C4+E4 C4+Eb4',
      home: 'C',
    },
    {
      id: 'play-a-minor-third-d-then-3',
      kind: 'play',
      title: {
        en: 'Play a minor third: D, then 3 half steps up',
        vi: 'Chơi quãng 3 thứ: D, rồi lên 3 nửa cung',
      },
      want: 'D4 F4',
      home: 'D',
      explain: { en: 'D to F: 3 half steps, a minor third.', vi: 'D đến F: 3 nửa cung, quãng 3 thứ.' },
    },
    {
      id: 'a-perfect-fifth-is-7-half-steps',
      kind: 'learn',
      title: { en: 'A perfect fifth is 7 half steps', vi: 'Quãng 5 đúng gồm 7 nửa cung' },
      text: {
        en: 'It sounds open and stable. Most chords you know have one inside.',
        vi: 'Nghe thoáng và vững. Hầu hết hợp âm bạn biết đều chứa một quãng 5.',
      },
      music: 'C4 G4 C4+G4',
      home: 'C',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-g-then-the-fifth-above-it',
      kind: 'play',
      title: { en: 'Play G, then the fifth above it', vi: 'Chơi G, rồi chơi nốt cao hơn một quãng 5' },
      text: { en: 'Count 7 half steps, or 5 letters.', vi: 'Đếm 7 nửa cung, hoặc 5 chữ cái.' },
      want: 'G4 D5',
      home: 'G',
      explain: { en: 'G to D, a perfect fifth.', vi: 'G đến D, một quãng 5 đúng.' },
    },
    {
      id: 'third-or-fifth',
      kind: 'quiz',
      title: { en: 'Third or fifth?', vi: 'Quãng 3 hay quãng 5?' },
      ear: 'C4 G4 C4+G4',
      answer: { en: 'A fifth: open and wide', vi: 'Quãng 5: thoáng và rộng' },
      others: [{ en: 'A third: close and sweet', vi: 'Quãng 3: gần và ngọt' }],
      explain: { en: 'That was C and G, 7 half steps apart.', vi: 'Đó là C và G, cách nhau 7 nửa cung.' },
    },
  ],
}
