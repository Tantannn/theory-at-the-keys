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
      title: { en: 'Soprano, alto, tenor, [bass](bass)', vi: 'Soprano, alto, tenor, [bass](bass)' },
      text: {
        en: 'A choir has four [voices](voice), SATB, so a three-note chord needs one note twice. Double the [root](root) first. Listen to F [major](major) from the bass up.',
        vi: 'Hợp xướng có bốn [bè](voice), SATB, nên hợp âm ba nốt phải lặp một nốt. Ưu tiên lặp [nốt gốc](root). Nghe F [trưởng](major) từ bè trầm lên.',
      },
      music: `F3 C4 A4 F5 ${ONE}`,
      home: 'F',
    },
    {
      id: 'move-as-little-as-possible',
      kind: 'learn',
      title: { en: 'Each [voice](voice) moves as little as it can', vi: 'Mỗi [bè](voice) di chuyển ít nhất có thể' },
      text: {
        en: '[I IV V I](romanNumeral) in F. Keep shared notes where they are and move the others by step. Only the [bass](bass) jumps. This is voice leading.',
        vi: '[I IV V I](romanNumeral) ở giọng F. Giữ nguyên nốt chung, các nốt khác đi từng bậc. Chỉ [bè trầm](bass) nhảy. Đó là dẫn bè.',
      },
      music: [ONE, FOUR, FIVE, ONE].join(' '),
      home: 'F',
      tempoMs: 1200,
    },
    {
      id: 'which-note-to-double',
      kind: 'quiz',
      title: { en: 'You write C [major](major) for four [voices](voice). Which note do you double first?', vi: 'Bạn viết C [trưởng](major) cho bốn [bè](voice). Nên lặp nốt nào trước?' },
      answer: 'C',
      others: ['E', 'G'],
      explain: { en: 'The [root](root) is the safest. Doubling the [third](third) makes the [chord](chord) sound thick.', vi: '[Nốt gốc](root) là an toàn nhất. Lặp [nốt thứ ba](third) làm [hợp âm](chord) nghe nặng.' },
    },
    {
      id: 'where-does-the-leading-note-go',
      kind: 'play',
      title: { en: 'In F [major](major) the soprano sings E over [V](romanNumeral). Play E, then where it must go', vi: 'Ở F [trưởng](major), soprano hát E trên [V](romanNumeral). Chơi E, rồi chơi nốt mà nó phải đi tới' },
      text: { en: 'The seventh note of the [scale](scale) leads one way.', vi: 'Nốt thứ bảy của [gam](scale) chỉ dẫn về một hướng.' },
      want: 'E5 F5',
      home: 'F',
      explain: { en: 'The [leading note](leadingNote) rises a [half step](halfStep) to [home](homeNote).', vi: '[Nốt dẫn](leadingNote) đi lên [nửa cung](halfStep) về [nốt chủ](homeNote).' },
    },
    {
      id: 'rules-of-thumb',
      kind: 'quiz',
      title: { en: 'Two [voices](voice) move from F–C to G–D, both up a step. What would a teacher mark?', vi: 'Hai [bè](voice) đi từ F–C sang G–D, cùng lên một bậc. Thầy cô sẽ gạch lỗi gì?' },
      ear: 'F3+C4 G3+D4',
      answer: { en: 'Parallel fifths', vi: 'Quãng 5 song song' },
      others: [
        { en: 'Voice crossing', vi: 'Các bè chéo nhau' },
        { en: 'A missing root', vi: 'Thiếu nốt gốc' },
      ],
      explain: {
        en: 'Both pairs are [fifths](fifth). Move one voice the other way. Also keep voices in order, and at most an [octave](octave) between neighbors above the [bass](bass).',
        vi: 'Cả hai cặp đều là [quãng 5](fifth). Hãy cho một bè đi ngược chiều. Ngoài ra giữ đúng thứ tự các bè, và hai bè cạnh nhau phía trên [bass](bass) cách nhau tối đa một [quãng 8](octave).',
      },
    },
  ],
}
