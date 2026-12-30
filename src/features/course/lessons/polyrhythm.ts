import type { Lesson } from '../types'

export const polyrhythm: Lesson = {
  id: 'polyrhythm',
  title: { en: 'Polyrhythm: two pulses at once', vi: 'Đa tiết tấu: hai mạch phách cùng lúc' },
  steps: [
    {
      id: 'three-against-two',
      kind: 'score',
      title: { en: '3 against 2', vi: '3 đấu 2' },
      text: {
        en: 'The right hand plays three even notes while the left plays two. They meet only on the [beat](beat). The order is: together, right, left, right.',
        vi: 'Tay phải chơi ba nốt cách đều nhau, trong khi tay trái chơi hai nốt. Hai tay chỉ đánh cùng nhau ở đầu [phách](beat). Thứ tự là: cùng lúc, tay phải, tay trái, tay phải.',
      },
      score: { right: 'G4:t A4:t B4:t C5:2 G4:t A4:t B4:t C5:2', left: 'C3:1 E3:1 G3:2 C3:1 E3:1 G3:2', beatsPerBar: 4 },
      bpm: 50,
    },
    {
      id: 'tap-three-against-two',
      kind: 'tap',
      title: { en: 'Tap 3 against 2 clicks', vi: 'Gõ 3 đấu với 2 tiếng gõ nhịp' },
      text: { en: 'Each [bar](bar) has two clicks. Fit three even taps into it.', vi: 'Mỗi [ô](bar) có hai tiếng gõ nhịp. Hãy chia đều ba lần gõ vào đó.' },
      rhythm: '2 2 2 | 2 2 2 | 6',
      beatsPerBar: 2,
      eighthsPerBeat: 3,
      bpm: 50,
      explain: {
        en: 'The second click falls exactly between your second and third taps.',
        vi: 'Tiếng gõ thứ hai rơi đúng giữa lần gõ thứ hai và thứ ba của bạn.',
      },
    },
    {
      id: 'four-against-three',
      kind: 'score',
      title: { en: '4 against 3', vi: '4 đấu 3' },
      text: {
        en: 'Four even notes above, three [beats](beat) below, meeting only on beat 1. Chopin wrote études on patterns like this.',
        vi: 'Bốn nốt cách đều nhau ở trên, ba [phách](beat) ở dưới, chỉ đánh cùng nhau ở phách 1. Chopin viết cả những bài étude dựa trên mẫu như vậy.',
      },
      score: {
        right: 'E5:1.5 D5:1.5 C5:1.5 B4:1.5 | E5:1.5 D5:1.5 C5:1.5 B4:1.5 | C5:6',
        left: 'C3:2 E3:2 G3:2 | C3:2 E3:2 G3:2 | C3:6',
        beatsPerBar: 3,
      },
      bpm: 60,
    },
    {
      id: 'tap-four-against-three',
      kind: 'tap',
      title: { en: 'Tap 4 against 3 clicks', vi: 'Gõ 4 đấu với 3 tiếng gõ nhịp' },
      text: {
        en: 'Four even taps, each a little shorter than a click. Aim for the 1.',
        vi: 'Bốn lần gõ cách đều nhau, mỗi lần ngắn hơn một phách một chút. Nhắm vào phách 1.',
      },
      rhythm: '1.5 1.5 1.5 1.5 | 1.5 1.5 1.5 1.5 | 6',
      beatsPerBar: 3,
      bpm: 60,
      explain: { en: '4 × ¾ of a [beat](beat) = 3 beats.', vi: '4 × ¾ [phách](beat) = 3 phách.' },
    },
    {
      id: 'when-do-they-meet',
      kind: 'quiz',
      title: { en: 'How often do the hands meet in one round of 5 against 4?', vi: 'Trong một vòng 5 đấu 4, hai tay đánh cùng nhau mấy lần?' },
      answer: { en: 'Once, at the start', vi: 'Một lần, ở đầu' },
      others: [
        { en: 'Four times', vi: 'Bốn lần' },
        { en: 'Never', vi: 'Không bao giờ' },
      ],
      explain: {
        en: '5 and 4 share no divisor above 1, so only the first notes line up. Learn it slowly on a grid of 20.',
        vi: '5 và 4 không có ước chung nào lớn hơn 1, nên chỉ nốt đầu trùng nhau. Hãy tập chậm trên lưới 20 ô.',
      },
    },
  ],
}
