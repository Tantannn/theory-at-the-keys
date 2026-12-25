import type { Lesson } from '../types'

const TWO = { en: 'Two', vi: 'Hai' }

export const meters: Lesson = {
  id: 'meters',
  title: { en: '2/4 and 6/8', vi: 'Nhịp 2/4 và 6/8' },
  steps: [
    {
      id: 'two-four-is-a-march',
      kind: 'rhythm',
      title: { en: '2/4 is left, right', vi: '2/4 là trái, phải' },
      text: {
        en: 'Two quarter-note beats in a bar: ONE two, ONE two. Marches and polkas use it.',
        vi: 'Mỗi ô nhịp có hai phách nốt đen: MỘT hai, MỘT hai. Nhạc hành khúc và polka dùng nhịp này.',
      },
      rhythm: '2 2 | 1 1 2 | 2 2 | 4',
      beatsPerBar: 2,
      bpm: 100,
    },
    {
      id: 'tap-in-two-four',
      kind: 'tap',
      title: { en: 'Tap in 2/4', vi: 'Gõ nhịp 2/4' },
      text: { en: 'Only two clicks to get ready.', vi: 'Chỉ nghe trước hai tiếng gõ nhịp.' },
      rhythm: '1 1 2 | 2 2 | 1 1 1 1 | 4',
      beatsPerBar: 2,
      bpm: 76,
      explain: { en: 'Two beats, then a new bar.', vi: 'Hai phách rồi sang ô nhịp mới.' },
    },
    {
      id: 'six-eight-rocks',
      kind: 'rhythm',
      title: { en: '6/8 rocks in two groups of three', vi: '6/8 đung đưa theo hai nhóm ba' },
      text: {
        en: 'Six eighth notes, but you feel two beats: ONE two three FOUR five six. Each beat is a dotted quarter. Many lullabies and slow ballads move this way.',
        vi: 'Sáu móc đơn, nhưng bạn cảm thấy hai phách: MỘT hai ba BỐN năm sáu. Mỗi phách là một nốt đen chấm dôi. Nhiều bài hát ru và ballad chậm đi theo kiểu này.',
      },
      rhythm: '1 1 1 1 1 1 | 3 3 | 2 1 2 1 | 6',
      beatsPerBar: 2,
      eighthsPerBeat: 3,
      bpm: 56,
    },
    {
      id: 'tap-in-six-eight',
      kind: 'tap',
      title: { en: 'Tap in 6/8', vi: 'Gõ nhịp 6/8' },
      text: { en: 'The click is the big beat. Fit three even notes into each one.', vi: 'Tiếng gõ là phách lớn. Chia đều ba nốt vào mỗi phách.' },
      rhythm: '3 1 1 1 | 3 3 | 1 1 1 3 | 6',
      beatsPerBar: 2,
      eighthsPerBeat: 3,
      bpm: 50,
      explain: { en: 'Three eighths fill one click.', vi: 'Ba móc đơn lấp đầy một tiếng gõ.' },
    },
    {
      id: 'six-eight-or-three-four',
      kind: 'quiz',
      title: { en: '3/4 and 6/8 both hold six eighth notes. How many main beats does 6/8 have?', vi: '3/4 và 6/8 đều chứa sáu móc đơn. 6/8 có mấy phách chính?' },
      answer: TWO,
      others: [
        { en: 'Three', vi: 'Ba' },
        { en: 'Six', vi: 'Sáu' },
      ],
      explain: {
        en: '6/8 is 3 + 3: two beats. 3/4 is 2 + 2 + 2: three beats.',
        vi: '6/8 là 3 + 3: hai phách. 3/4 là 2 + 2 + 2: ba phách.',
      },
    },
  ],
}
