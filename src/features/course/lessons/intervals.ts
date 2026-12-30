import type { Lesson } from '../types'

export const intervals: Lesson = {
  id: 'intervals',
  title: { en: 'Intervals', vi: 'Quãng' },
  steps: [
    {
      id: 'an-interval-is-the-distance-between-two',
      kind: 'learn',
      title: {
        en: 'An [interval](interval) is the distance between two notes',
        vi: '[Quãng](interval) là khoảng cách giữa hai nốt',
      },
      text: {
        en: 'Count the letters, including both ends. C to E is C, D, E: a [third](third).',
        vi: 'Đếm chữ cái, tính cả hai đầu. Từ C đến E là C, D, E: [quãng 3](third).',
      },
      music: 'C4 E4 C4+E4',
      home: 'C',
      picture: { kind: 'ruler' },
    },
    {
      id: 'thirds-come-in-two-sizes',
      kind: 'learn',
      title: { en: '[Thirds](third) come in two sizes', vi: '[Quãng 3](third) có hai loại' },
      text: {
        en: 'A [major third](majorThird) is 4 [half steps](halfStep). A [minor third](minorThird) is 3. That single half step is the difference between a [major](major) and a [minor](minor) sound.',
        vi: '[Quãng 3 trưởng](majorThird) gồm 4 [nửa cung](halfStep). [Quãng 3 thứ](minorThird) gồm 3 nửa cung. Chỉ nửa cung đó làm nên khác biệt giữa màu sắc [trưởng](major) và [thứ](minor).',
      },
      music: 'C4+E4 C4+Eb4',
      home: 'C',
    },
    {
      id: 'play-a-minor-third-d-then-3',
      kind: 'play',
      title: {
        en: 'Play a [minor third](minorThird): D, then 3 [half steps](halfStep) up',
        vi: 'Chơi [quãng 3 thứ](minorThird): D, rồi lên 3 [nửa cung](halfStep)',
      },
      want: 'D4 F4',
      home: 'D',
      explain: { en: 'D to F: 3 half steps, a minor third.', vi: 'D đến F: 3 nửa cung, quãng 3 thứ.' },
    },
    {
      id: 'a-perfect-fifth-is-7-half-steps',
      kind: 'learn',
      title: { en: 'A perfect [fifth](fifth) is 7 [half steps](halfStep)', vi: '[Quãng 5](fifth) đúng gồm 7 [nửa cung](halfStep)' },
      text: {
        en: 'It sounds open and stable. Most [chords](chord) you know have one inside.',
        vi: 'Nghe thoáng và vững. Hầu hết [hợp âm](chord) bạn biết đều chứa một quãng 5.',
      },
      music: 'C4 G4 C4+G4',
      home: 'C',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-g-then-the-fifth-above-it',
      kind: 'play',
      title: { en: 'Play G, then the [fifth](fifth) above it', vi: 'Chơi G, rồi chơi nốt cao hơn một [quãng 5](fifth)' },
      text: { en: 'Count 7 [half steps](halfStep), or 5 letters.', vi: 'Đếm 7 [nửa cung](halfStep), hoặc 5 chữ cái.' },
      want: 'G4 D5',
      home: 'G',
      explain: { en: 'G to D, a perfect fifth.', vi: 'G đến D, một quãng 5 đúng.' },
    },
    {
      id: 'third-or-fifth',
      kind: 'quiz',
      title: { en: '[Third](third) or [fifth](fifth)?', vi: '[Quãng 3](third) hay [quãng 5](fifth)?' },
      ear: 'C4 G4 C4+G4',
      answer: { en: 'A fifth: open and wide', vi: 'Quãng 5: thoáng và rộng' },
      others: [{ en: 'A third: close and sweet', vi: 'Quãng 3: gần và ngọt' }],
      explain: { en: 'That was C and G, 7 [half steps](halfStep) apart.', vi: 'Đó là C và G, cách nhau 7 [nửa cung](halfStep).' },
    },
  ],
}
