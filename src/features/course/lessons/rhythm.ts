import type { Lesson } from '../types'

const THREE = { en: '3 beats', vi: '3 phách' }

export const rhythm: Lesson = {
  id: 'rhythm',
  title: { en: 'Rhythm: when to play', vi: 'Tiết tấu: chơi vào lúc nào' },
  steps: [
    {
      id: 'the-beat',
      kind: 'rhythm',
      title: { en: 'The [beat](beat) is a steady pulse', vi: '[Phách](beat) là nhịp đập đều đặn' },
      text: {
        en: 'It is what you tap your foot to. A [quarter note](quarterNote) lasts one beat. Four beats fill one [bar](bar) here, and a line closes each bar.',
        vi: 'Đó là nhịp mà chân bạn gõ theo. [Nốt đen](quarterNote) dài một phách. Ở đây bốn phách làm đầy một [ô nhịp](bar), và mỗi ô kết thúc bằng một vạch.',
      },
      rhythm: '2 2 2 2 | 2 2 2 2',
      beatsPerBar: 4,
    },
    {
      id: 'shape-shows-length',
      kind: 'rhythm',
      title: { en: 'The shape of a note is its length', vi: 'Hình dạng nốt cho biết độ dài' },
      text: {
        en: 'Height on the staff says which note. Shape says how long. A hollow head lasts longer, and no stem lasts longest.',
        vi: 'Vị trí cao thấp cho biết đó là nốt nào. Hình dạng cho biết nốt dài bao lâu. Đầu nốt rỗng thì dài hơn, không có thân nốt thì dài nhất.',
      },
      picture: { kind: 'noteValues', lengths: [2, 4, 8] },
      rhythm: '8 | 4 4 | 2 2 2 2 | 8',
      beatsPerBar: 4,
      bpm: 100,
    },
    {
      id: 'how-long-is-a-half-note',
      kind: 'quiz',
      title: { en: 'How many [quarter notes](quarterNote) fit in one half note?', vi: 'Một nốt trắng bằng mấy [nốt đen](quarterNote)?' },
      answer: '2',
      others: ['1', '4'],
      explain: { en: 'A half note is half of a four-[beat](beat) [bar](bar): 2 beats.', vi: 'Nốt trắng dài bằng nửa [ô nhịp](bar) bốn [phách](beat): 2 phách.' },
    },
    {
      id: 'tap-quarters-and-halves',
      kind: 'tap',
      title: { en: 'Tap this rhythm', vi: 'Gõ tiết tấu này' },
      text: {
        en: 'You get one [bar](bar) of clicks first. Tap once at the start of each note and count on through the long ones.',
        vi: 'Bạn sẽ nghe một [ô nhịp](bar) đếm trước. Gõ một lần mỗi khi có nốt bắt đầu, và vẫn đếm đều trong các nốt dài.',
      },
      rhythm: '2 2 4 | 2 2 4',
      beatsPerBar: 4,
      explain: { en: 'The [half note](halfNote) lasts two clicks, but you tap only on the first.', vi: '[Nốt trắng](halfNote) dài hai tiếng gõ nhịp, nhưng bạn chỉ gõ ở tiếng đầu.' },
    },
    {
      id: 'eighths-split-the-beat',
      kind: 'rhythm',
      title: { en: '[Eighth notes](eighthNote) split the [beat](beat) in two', vi: '[Móc đơn](eighthNote) chia [phách](beat) làm đôi' },
      text: {
        en: 'Count "1 and 2 and 3 and 4 and". Alone, an eighth has a flag. Two in one beat are joined by a beam.',
        vi: 'Đếm "1 và 2 và 3 và 4 và". Đứng một mình, móc đơn có một cái móc. Hai nốt trong cùng một phách được nối bằng một gạch ngang, gọi là gạch nhóm.',
      },
      picture: { kind: 'noteValues', lengths: [1, 2] },
      rhythm: '2 2 1 1 1 1 | 1 1 1 1 4',
      beatsPerBar: 4,
    },
    {
      id: 'tap-eighths',
      kind: 'tap',
      title: { en: 'Tap with [eighth notes](eighthNote)', vi: 'Gõ với [móc đơn](eighthNote)' },
      text: { en: 'Two even taps in every beamed [beat](beat).', vi: 'Mỗi [phách](beat) có gạch nhóm thì gõ hai lần đều nhau.' },
      rhythm: '2 1 1 2 2 | 1 1 1 1 4',
      beatsPerBar: 4,
      bpm: 72,
      explain: { en: 'The click falls on the first of each pair.', vi: 'Tiếng gõ nhịp rơi vào nốt đầu của mỗi cặp.' },
    },
    {
      id: 'rests-are-counted',
      kind: 'rhythm',
      title: { en: 'A [rest](rest) is silence you count', vi: '[Dấu lặng](rest) là khoảng im lặng vẫn phải đếm' },
      text: { en: 'The [beat](beat) keeps going. You just don’t play.', vi: '[Phách](beat) vẫn tiếp tục. Bạn chỉ không chơi nốt nào.' },
      rhythm: '2 r2 2 r2 | 2 2 r2 2',
      beatsPerBar: 4,
    },
    {
      id: 'a-dot-adds-half',
      kind: 'rhythm',
      title: { en: 'A dot adds half the length', vi: 'Dấu chấm thêm một nửa độ dài' },
      text: {
        en: 'A [quarter](quarterNote) is 1 [beat](beat), so a [dotted](dotted) quarter is 1½. An [eighth](eighthNote) usually fills the gap. You can hear this long-short in Ode to Joy.',
        vi: '[Nốt đen](quarterNote) là 1 [phách](beat), nên đen [chấm dôi](dotted) là 1½. Thường có một [móc đơn](eighthNote) lấp phần còn lại. Bạn nghe được kiểu dài-ngắn này trong Ode to Joy.',
      },
      picture: { kind: 'noteValues', lengths: [1, 2, 3] },
      rhythm: '3 1 4 | 3 1 4',
      beatsPerBar: 4,
    },
    {
      id: 'how-long-is-a-dotted-half',
      kind: 'quiz',
      title: { en: 'How long is a [dotted](dotted) [half note](halfNote)?', vi: '[Nốt trắng](halfNote) [chấm dôi](dotted) dài bao lâu?' },
      answer: THREE,
      others: [
        { en: '2½ beats', vi: '2½ phách' },
        { en: '4 beats', vi: '4 phách' },
      ],
      explain: { en: '2 [beats](beat), plus half of 2: 3 beats.', vi: '2 [phách](beat), cộng một nửa của 2: 3 phách.' },
    },
    {
      id: 'three-beats-in-a-bar',
      kind: 'rhythm',
      title: { en: '3/4 has three [beats](beat) in a [bar](bar)', vi: 'Nhịp 3/4 có ba [phách](beat) mỗi [ô](bar)' },
      text: {
        en: 'The top number counts the beats. The bottom 4 means each beat is a [quarter note](quarterNote). Feel the strong 1: ONE two three. That is a waltz.',
        vi: 'Số trên là số phách. Số 4 ở dưới nghĩa là mỗi phách là một [nốt đen](quarterNote). Hãy cảm nhận phách 1 mạnh hơn: MỘT hai ba. Đó là điệu valse.',
      },
      rhythm: '2 2 2 | 2 2 2 | 4 2 | 6',
      beatsPerBar: 3,
      bpm: 100,
    },
    {
      id: 'tap-in-three',
      kind: 'tap',
      title: { en: 'Tap in 3/4', vi: 'Gõ nhịp 3/4' },
      text: { en: 'The count-in is three clicks this time.', vi: 'Lần này có ba tiếng gõ đếm trước.' },
      rhythm: '4 2 | 2 2 2 | 4 2 | 6',
      beatsPerBar: 3,
      bpm: 88,
      explain: { en: 'Amazing Grace moves in this same three. Try it in Songs.', vi: 'Amazing Grace cũng đi theo nhịp ba này. Thử nghe trong phần Bài hát.' },
    },
  ],
}
