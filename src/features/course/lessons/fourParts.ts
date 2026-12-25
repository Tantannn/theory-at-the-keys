import type { Lesson } from '../types'

const ONE = 'F3+C4+A4+F5'
const FOUR = 'Bb3+D4+Bb4+F5'
const FIVE = 'C3+C4+G4+E5'

export const fourParts: Lesson = {
  id: 'four-parts',
  title: { en: 'Writing for four voices', vi: 'Viết cho bốn bè' },
  steps: [
    {
      id: 'soprano-alto-tenor-bass',
      kind: 'learn',
      title: { en: 'Soprano, alto, tenor, bass', vi: 'Soprano, alto, tenor, bass' },
      text: {
        en: 'A choir has four voices, SATB, so a three-note chord needs one note twice. Double the root first. Listen to F major from the bass up.',
        vi: 'Hợp xướng có bốn bè, SATB, nên hợp âm ba nốt phải lặp một nốt. Ưu tiên lặp nốt gốc. Nghe F trưởng từ bè trầm lên.',
      },
      music: `F3 C4 A4 F5 ${ONE}`,
      home: 'F',
    },
    {
      id: 'move-as-little-as-possible',
      kind: 'learn',
      title: { en: 'Each voice moves as little as it can', vi: 'Mỗi bè di chuyển ít nhất có thể' },
      text: {
        en: 'I IV V I in F. Keep shared notes where they are and move the others by step. Only the bass jumps. This is voice leading.',
        vi: 'I IV V I ở giọng F. Giữ nguyên nốt chung, các nốt khác đi từng bậc. Chỉ bè trầm nhảy. Đó là dẫn bè.',
      },
      music: [ONE, FOUR, FIVE, ONE].join(' '),
      home: 'F',
      tempoMs: 1200,
    },
    {
      id: 'which-note-to-double',
      kind: 'quiz',
      title: { en: 'You write C major for four voices. Which note do you double first?', vi: 'Bạn viết C trưởng cho bốn bè. Nên lặp nốt nào trước?' },
      answer: 'C',
      others: ['E', 'G'],
      explain: { en: 'The root is the safest. Doubling the third makes the chord sound thick.', vi: 'Nốt gốc là an toàn nhất. Lặp nốt thứ ba làm hợp âm nghe nặng.' },
    },
    {
      id: 'where-does-the-leading-note-go',
      kind: 'play',
      title: { en: 'In F major the soprano sings E over V. Play E, then where it must go', vi: 'Ở F trưởng, soprano hát E trên V. Chơi E, rồi nốt nó phải đi tới' },
      text: { en: 'The seventh note of the scale leads one way.', vi: 'Nốt thứ bảy của gam chỉ dẫn về một hướng.' },
      want: 'E5 F5',
      home: 'F',
      explain: { en: 'The leading note rises a half step to home.', vi: 'Nốt dẫn đi lên nửa cung về nốt chủ.' },
    },
    {
      id: 'rules-of-thumb',
      kind: 'quiz',
      title: { en: 'Two voices move from F–C to G–D, both up a step. What would a teacher mark?', vi: 'Hai bè đi từ F–C sang G–D, cùng lên một bậc. Thầy cô sẽ gạch lỗi gì?' },
      ear: 'F3+C4 G3+D4',
      answer: { en: 'Parallel fifths', vi: 'Quãng 5 song song' },
      others: [
        { en: 'Voice crossing', vi: 'Các bè chéo nhau' },
        { en: 'A missing root', vi: 'Thiếu nốt gốc' },
      ],
      explain: {
        en: 'Both pairs are fifths. Move one voice the other way. Also keep voices in order, and at most an octave between neighbors above the bass.',
        vi: 'Cả hai cặp đều là quãng 5. Hãy cho một bè đi ngược chiều. Ngoài ra giữ đúng thứ tự các bè, và hai bè cạnh nhau phía trên bass cách nhau tối đa một quãng 8.',
      },
    },
  ],
}
