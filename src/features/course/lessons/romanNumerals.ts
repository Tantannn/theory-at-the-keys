import type { Lesson } from '../types'

export const romanNumerals: Lesson = {
  id: 'roman-numerals',
  title: { en: 'Reading I V vi IV', vi: 'Đọc hiểu I V vi IV' },
  steps: [
    {
      id: 'the-number-is-the-scale-step',
      kind: 'learn',
      title: { en: 'The number says where the chord starts', vi: 'Con số cho biết hợp âm bắt đầu từ đâu' },
      text: {
        en: 'V is 5. In C major, count C D E F G: the fifth note is G. So V is the chord built on G.',
        vi: 'V là số 5. Trong giọng C trưởng, đếm C D E F G: nốt thứ năm là G. Vậy V là hợp âm dựng trên G.',
      },
      music: 'C4 D4 E4 F4 G4 G4+B4+D5',
      home: 'C',
    },
    {
      id: 'capital-major-small-minor',
      kind: 'learn',
      title: { en: 'Capital is major, small is minor', vi: 'Chữ hoa là trưởng, chữ thường là thứ' },
      text: {
        en: 'I and i are both 1. I is C E G, major and brighter. i is C E♭ G, minor and darker. The size of the letters tells you which middle note to play.',
        vi: 'I và i đều là số 1. I là C E G, trưởng, nghe sáng hơn. i là C E♭ G, thứ, nghe tối hơn. Chữ hoa hay thường cho bạn biết phải chơi nốt giữa nào.',
      },
      music: 'C4+E4+G4 C4+Eb4+G4',
      home: 'C',
      tempoMs: 1300,
    },
    {
      id: 'what-does-vi-tell-you',
      kind: 'quiz',
      title: { en: 'What does vi tell you?', vi: 'vi cho bạn biết điều gì?' },
      answer: { en: 'A minor chord on the 6th note', vi: 'Hợp âm thứ trên nốt thứ 6' },
      others: [
        { en: 'A major chord on the 6th note', vi: 'Hợp âm trưởng trên nốt thứ 6' },
        { en: 'A minor chord on the 4th note', vi: 'Hợp âm thứ trên nốt thứ 4' },
      ],
      explain: { en: 'V is 5 and one more makes 6. Small letters mean minor.', vi: 'V là 5, thêm một là 6. Chữ thường nghĩa là thứ.' },
    },
    {
      id: 'why-some-are-small',
      kind: 'learn',
      title: { en: 'You don’t choose the size. The scale does', vi: 'Chữ hoa hay thường là do gam quyết định' },
      text: {
        en: 'Using only C major notes, the chord on C is C E G: major, so I. The chord on A is A C E: minor, so vi. Every major key gives I ii iii IV V vi vii°. The small circle means diminished.',
        vi: 'Khi chỉ dùng các nốt của C trưởng, hợp âm trên C là C E G: trưởng, nên viết I. Hợp âm trên A là A C E: thứ, nên viết vi. Giọng trưởng nào cũng cho I ii iii IV V vi vii°. Vòng tròn nhỏ nghĩa là hợp âm giảm.',
      },
      music: 'C4+E4+G4 A4+C5+E5',
      home: 'C',
      tempoMs: 1300,
    },
    {
      id: 'one-five-six-four-in-c',
      kind: 'learn',
      title: { en: 'I V vi IV in C is C G Am F', vi: 'I V vi IV trong giọng C là C G Am F' },
      text: { en: 'Many pop songs loop these four chords.', vi: 'Rất nhiều bài nhạc pop lặp lại bốn hợp âm này.' },
      music: 'C4+E4+G4 G4+B4+D5 A4+C5+E5 F4+A4+C5',
      home: 'C',
    },
    {
      id: 'same-numbers-in-g',
      kind: 'learn',
      title: { en: 'Same numbers in G: G D Em C', vi: 'Vẫn các số đó trong giọng G: G D Em C' },
      text: {
        en: 'Different notes, same tune shape. That is why musicians use numbers: learn it once, play it in any key.',
        vi: 'Nốt khác, nhưng cảm giác vẫn vậy. Vì thế nhạc sĩ dùng số: học một lần, chơi được ở mọi giọng.',
      },
      music: 'G3+B3+D4 D4+F#4+A4 E4+G4+B4 C4+E4+G4',
      home: 'G',
    },
    {
      id: 'play-vi-in-c-major',
      kind: 'play',
      title: { en: 'Play vi in C major', vi: 'Chơi hợp âm vi của giọng C trưởng' },
      text: { en: 'Find the sixth note, then build a chord from C major notes.', vi: 'Tìm nốt thứ sáu, rồi dựng hợp âm bằng các nốt của C trưởng.' },
      want: 'A4+C5+E5',
      home: 'A',
      explain: { en: 'vi is A minor: A C E.', vi: 'vi là A thứ: A C E.' },
    },
  ],
}
