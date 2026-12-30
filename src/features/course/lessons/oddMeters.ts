import type { Lesson } from '../types'

export const oddMeters: Lesson = {
  id: 'odd-meters',
  title: { en: 'Odd time signatures', vi: 'Các loại nhịp lẻ' },
  steps: [
    {
      id: 'five-four',
      kind: 'rhythm',
      title: { en: '5/4 is often 3 + 2', vi: '5/4 thường là 3 + 2' },
      text: {
        en: 'Do not count straight to five. Feel a three and then a two: ONE two three FOUR five.',
        vi: 'Đừng đếm thẳng đến năm. Hãy cảm nhận ba rồi hai: MỘT hai ba BỐN năm.',
      },
      rhythm: '3 1 2 2 2 | 3 1 2 4',
      beatsPerBar: 5,
      beatGroups: [3, 2],
      bpm: 120,
    },
    {
      id: 'seven-eight',
      kind: 'rhythm',
      title: { en: '7/8 as 2 + 2 + 3', vi: '7/8 chia 2 + 2 + 3' },
      text: {
        en: 'Two short [beats](beat) and a long one, common in Balkan dances. The beams show the groups, and a strong click starts each one.',
        vi: 'Hai [phách](beat) ngắn và một phách dài, thường gặp trong các điệu múa vùng Balkan. Các gạch nhóm nốt phân chia từng nhóm, và mỗi nhóm bắt đầu bằng một tiếng gõ mạnh.',
      },
      rhythm: '1 1 1 1 1 1 1 | 2 2 3',
      beatsPerBar: 7,
      eighthsPerBeat: 1,
      beatGroups: [2, 2, 3],
      bpm: 160,
    },
    {
      id: 'tap-seven-eight',
      kind: 'tap',
      title: { en: 'Tap the groups of 7/8', vi: 'Gõ các nhóm của 7/8' },
      text: { en: 'Short, short, long. Tap with each strong click.', vi: 'Ngắn, ngắn, dài. Gõ cùng mỗi tiếng gõ mạnh.' },
      rhythm: '2 2 3 | 2 2 3 | 2 2 3',
      beatsPerBar: 7,
      eighthsPerBeat: 1,
      beatGroups: [2, 2, 3],
      bpm: 140,
      explain: { en: 'You counted 2 + 2 + 3, not 7.', vi: 'Bạn đã đếm 2 + 2 + 3, chứ không đếm 7.' },
    },
    {
      id: 'tap-five-eight',
      kind: 'tap',
      title: { en: 'Tap in 5/8', vi: 'Gõ nhịp 5/8' },
      text: { en: 'Long, short: 3 + 2.', vi: 'Dài, ngắn: 3 + 2.' },
      rhythm: '3 2 | 3 2 | 3 2 | 3 2',
      beatsPerBar: 5,
      eighthsPerBeat: 1,
      beatGroups: [3, 2],
      bpm: 130,
      explain: { en: 'Uneven [beats](beat), steady [eighths](eighthNote).', vi: '[Phách](beat) không đều, nhưng [móc đơn](eighthNote) vẫn đều.' },
    },
    {
      id: 'split-eleven',
      kind: 'quiz',
      title: { en: 'Which grouping fits one [bar](bar) of 11/8?', vi: 'Cách chia nào vừa một [ô nhịp](bar) 11/8?' },
      answer: '3 + 3 + 3 + 2',
      others: ['3 + 3 + 2 + 2', '2 + 3 + 2 + 3'],
      explain: {
        en: '3 + 3 + 3 + 2 = 11. The others add up to 10. Odd bars are built from twos and threes.',
        vi: '3 + 3 + 3 + 2 = 11. Hai cách kia chỉ được 10. Nhịp lẻ được ghép từ nhóm hai và nhóm ba.',
      },
    },
    {
      id: 'polymeter',
      kind: 'quiz',
      title: {
        en: 'The drums play in 4 while the guitar repeats a riff of 3 [beats](beat). After how many beats do they line up?',
        vi: 'Trống chơi nhịp 4 trong khi guitar lặp một đoạn 3 [phách](beat). Sau mấy phách thì chúng khớp lại?',
      },
      answer: '12',
      others: ['7', '4'],
      explain: {
        en: '12 is the smallest number that both 3 and 4 divide. Same beat, different [bar](bar) lengths: that is polymeter.',
        vi: '12 là số nhỏ nhất chia hết cho cả 3 và 4. Cùng phách nhưng độ dài [ô nhịp](bar) khác nhau: đó là đa nhịp (polymeter).',
      },
    },
    {
      id: 'metric-modulation',
      kind: 'quiz',
      title: {
        en: 'At 80 [beats](beat) a minute, the [eighth note](eighthNote) becomes the new beat. What is the new tempo?',
        vi: 'Ở 80 [phách](beat) mỗi phút, [móc đơn](eighthNote) trở thành phách mới. Tốc độ mới là bao nhiêu?',
      },
      answer: '160',
      others: ['40', '120'],
      explain: {
        en: 'Two eighths fit in a beat, so 2 × 80. Changing tempo through a shared note value is metric modulation.',
        vi: 'Một phách có hai móc đơn, nên 2 × 80. Đổi tốc độ thông qua một độ dài nốt chung gọi là metric modulation.',
      },
    },
  ],
}
