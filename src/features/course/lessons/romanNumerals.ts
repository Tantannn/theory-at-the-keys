import type { Lesson } from '../types'

export const romanNumerals: Lesson = {
  id: 'roman-numerals',
  title: { en: 'Reading I V vi IV', vi: 'Đọc hiểu I V vi IV' },
  steps: [
    {
      id: 'the-number-is-the-scale-step',
      kind: 'learn',
      title: { en: 'The number says where the [chord](chord) starts', vi: 'Con số cho biết [hợp âm](chord) bắt đầu từ đâu' },
      text: {
        en: '[V](romanNumeral) is 5. In C [major](major), count C D E F G: the fifth note is G. So V is the chord built on G: G B D.',
        vi: '[V](romanNumeral) là số 5. Trong giọng C [trưởng](major), đếm C D E F G: nốt thứ năm là G. Vậy V là hợp âm dựng trên G: G B D.',
      },
      music: 'C4 D4 E4 F4 G4 G4+B4+D5',
      home: 'C',
    },
    {
      id: 'capital-major-small-minor',
      kind: 'learn',
      title: { en: 'Capital is [major](major), small is [minor](minor)', vi: 'Chữ hoa là [trưởng](major), chữ thường là [thứ](minor)' },
      text: {
        en: '[I](romanNumeral) and i are both 1. I is C E G, major and brighter. i is C E♭ G, minor and darker. The size of the letters tells you which middle note to play.',
        vi: '[I](romanNumeral) và i đều là số 1. I là C E G, trưởng, nghe sáng hơn. i là C E♭ G, thứ, nghe tối hơn. Chữ hoa hay thường cho bạn biết phải chơi nốt giữa nào.',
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
      explain: { en: 'V is 5 and one more makes 6. Small letters mean [minor](minor).', vi: 'V là 5, thêm một là 6. Chữ thường nghĩa là [thứ](minor).' },
    },
    {
      id: 'musicians-number-them',
      kind: 'learn',
      title: { en: 'All seven [chords](chord), numbered', vi: 'Cả bảy [hợp âm](chord), có đánh số' },
      text: {
        en: '[I ii iii IV V vi vii°](romanNumeral). Every [major](major) [key](musicKey) gives the same row, because every [major scale](majorScale) has the same spacing. The small circle means [diminished](diminished).',
        vi: '[I ii iii IV V vi vii°](romanNumeral). Mỗi [giọng](musicKey) [trưởng](major) đều tạo ra dãy này, vì [gam trưởng](majorScale) nào cũng có khoảng cách giống nhau. Vòng tròn nhỏ nghĩa là hợp âm [giảm](diminished).',
      },
      music: 'C4+E4+G4 D4+F4+A4 E4+G4+B4 F4+A4+C5 G4+B4+D5 A4+C5+E5 B4+D5+F5',
      home: 'C',
    },
    {
      id: 'in-a-major-key-which-chords-are',
      kind: 'quiz',
      title: {
        en: 'In a [major](major) [key](musicKey), which [chords](chord) are major?',
        vi: 'Trong [giọng](musicKey) [trưởng](major), những [hợp âm](chord) nào là trưởng?',
      },
      answer: { en: 'I, IV and V', vi: 'I, IV và V' },
      others: [{ en: 'I, ii and iii', vi: 'I, ii và iii' }, { en: 'All of them', vi: 'Tất cả' }],
      explain: {
        en: '[I](romanNumeral), IV and V are major in every major key. ii, iii and vi are [minor](minor).',
        vi: '[I](romanNumeral), IV và V là trưởng trong mọi giọng trưởng. ii, iii và vi là [thứ](minor).',
      },
    },
    {
      id: 'play-the-iv-chord-in-c-major',
      kind: 'play',
      title: { en: 'Play the [IV](romanNumeral) [chord](chord) in the [key](musicKey) of C [major](major)', vi: 'Chơi [hợp âm](chord) [IV](romanNumeral) của [giọng](musicKey) C [trưởng](major)' },
      text: {
        en: 'IV is 4. Count up the C major scale to the fourth note, then take one, skip one from there.',
        vi: 'IV là số 4. Đếm lên gam C trưởng đến nốt thứ tư, rồi từ đó lấy một nốt, bỏ qua một nốt.',
      },
      want: 'F4+A4+C5',
      home: 'C',
      explain: {
        en: 'C D E F: the fourth note is F, so IV is F major. It belongs to the key of C major because F, A and C are all in the C major scale.',
        vi: 'C D E F: nốt thứ tư là F, nên IV là F trưởng. Nó thuộc giọng C trưởng vì F, A và C đều nằm trong gam C trưởng.',
      },
    },
    {
      id: 'play-the-v-chord-in-g-major',
      kind: 'play',
      title: { en: 'Play the [V](romanNumeral) [chord](chord) in the [key](musicKey) of G [major](major)', vi: 'Chơi [hợp âm](chord) [V](romanNumeral) của [giọng](musicKey) G [trưởng](major)' },
      text: { en: 'G major has one [sharp](sharp): F♯.', vi: 'G trưởng có một [dấu thăng](sharp): F♯.' },
      want: 'D4+F#4+A4',
      home: 'G',
      explain: {
        en: 'V in G is D major. The F♯ comes from the key.',
        vi: 'V của G là D trưởng. Nốt F♯ đến từ giọng G.',
      },
    },
    {
      id: 'what-is-the-ii-chord-in-g',
      kind: 'quiz',
      title: { en: 'What is the [ii](romanNumeral) [chord](chord) in G [major](major)?', vi: '[Hợp âm](chord) [ii](romanNumeral) của giọng G [trưởng](major) là gì?' },
      answer: { en: 'A minor', vi: 'A thứ' },
      others: [{ en: 'A major', vi: 'A trưởng' }, { en: 'B minor', vi: 'B thứ' }],
      explain: {
        en: 'The second note of G major is A, and ii is always [minor](minor).',
        vi: 'Nốt thứ hai của gam G trưởng là A, và ii luôn là [thứ](minor).',
      },
    },
    {
      id: 'one-five-six-four-in-c',
      kind: 'learn',
      title: { en: '[I V vi IV](romanNumeral) in C is C G Am F', vi: '[I V vi IV](romanNumeral) trong giọng C là C G Am F' },
      text: { en: 'Many pop songs loop these four [chords](chord).', vi: 'Rất nhiều bài nhạc pop lặp lại bốn [hợp âm](chord) này.' },
      music: 'C4+E4+G4 G4+B4+D5 A4+C5+E5 F4+A4+C5',
      home: 'C',
    },
    {
      id: 'same-numbers-in-g',
      kind: 'learn',
      title: { en: 'Same numbers in G: G D Em C', vi: 'Vẫn các số đó trong giọng G: G D Em C' },
      text: {
        en: 'Different notes, same tune shape. That is why musicians use numbers: learn it once, play it in any [key](musicKey).',
        vi: 'Nốt khác, nhưng cảm giác vẫn vậy. Vì thế nhạc sĩ dùng số: học một lần, chơi được ở mọi [giọng](musicKey).',
      },
      music: 'G3+B3+D4 D4+F#4+A4 E4+G4+B4 C4+E4+G4',
      home: 'G',
    },
    {
      id: 'play-vi-in-c-major',
      kind: 'play',
      title: { en: 'Play [vi](romanNumeral) in the [key](musicKey) of C [major](major)', vi: 'Chơi hợp âm [vi](romanNumeral) của [giọng](musicKey) C [trưởng](major)' },
      text: { en: 'Find the sixth note, then build a [chord](chord) from C major notes.', vi: 'Tìm nốt thứ sáu, rồi dựng [hợp âm](chord) bằng các nốt của C trưởng.' },
      want: 'A4+C5+E5',
      home: 'C',
      explain: { en: 'vi is A [minor](minor): A C E.', vi: 'vi là A [thứ](minor): A C E.' },
    },
  ],
}
