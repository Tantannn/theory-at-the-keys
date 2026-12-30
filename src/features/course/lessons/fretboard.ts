import type { Lesson } from '../types'

export const fretboard: Lesson = {
  id: 'fretboard',
  title: { en: 'Finding notes on the neck', vi: 'Tìm nốt trên cần đàn' },
  instrument: 'guitar',
  steps: [
    {
      id: 'six-open-strings',
      kind: 'learn',
      title: { en: 'Six strings: E A D G B E', vi: 'Sáu dây: E A D G B E' },
      text: {
        en: 'From thickest to thinnest. Each open string is a note to count up from. The first and last are both E, two [octaves](octave) apart.',
        vi: 'Từ dây to nhất đến dây nhỏ nhất. Mỗi dây buông là một điểm bắt đầu để đếm lên. Dây đầu và dây cuối đều là E, cách nhau hai [quãng 8](octave).',
      },
      music: 'E3 A3 D4 G4 B4 E5',
    },
    {
      id: 'count-up-from-an-open-string',
      kind: 'quiz',
      title: { en: 'Which note is fret 3 on the low E string?', vi: 'Phím 3 trên dây E trầm là nốt nào?' },
      text: { en: 'One fret is one [half step](halfStep).', vi: 'Mỗi phím là [nửa cung](halfStep).' },
      answer: 'G',
      others: ['F', 'A'],
      explain: { en: 'E, F, F♯, G: three half steps up.', vi: 'E, F, F♯, G: lên ba nửa cung.' },
    },
    {
      id: 'play-c-on-the-a-string',
      kind: 'play',
      title: { en: 'Find C on the A string', vi: 'Tìm nốt C trên dây A' },
      text: { en: 'Count up from A. B to C is only one fret.', vi: 'Đếm lên từ A. Từ B lên C chỉ một phím.' },
      want: 'C4',
      explain: { en: 'Fret 3: A, A♯, B, C.', vi: 'Phím 3: A, A♯, B, C.' },
    },
    {
      id: 'fifth-fret-matches-next-string',
      kind: 'learn',
      title: { en: 'Fret 5 matches the next open string', vi: 'Phím 5 trùng với dây buông kế tiếp' },
      text: {
        en: 'Fret 5 on low E is A, the same note as the open A string. It works for every pair except G to B, where it is fret 4. People tune guitars this way.',
        vi: 'Phím 5 dây E trầm là A, trùng với dây A buông. Cặp dây nào cũng vậy, trừ cặp G và B thì dùng phím 4. Người ta lên dây đàn theo cách này.',
      },
      music: 'A3 D4 G4 B4 E5',
    },
    {
      id: 'fret-twelve-starts-over',
      kind: 'learn',
      title: { en: 'Fret 12 starts over', vi: 'Đến phím 12 thì lặp lại' },
      text: {
        en: 'Twelve [half steps](halfStep) make an [octave](octave). So fret 12 has the same name as the open string, one octave higher.',
        vi: 'Mười hai [nửa cung](halfStep) là một [quãng 8](octave). Vì vậy phím 12 cùng tên với dây buông, cao hơn một quãng 8.',
      },
      music: 'E5 E6',
    },
  ],
}
