import type { Lesson } from '../types'

export const secondaryDominants: Lesson = {
  id: 'secondary-dominants',
  title: { en: 'Secondary dominants', vi: 'Hợp âm át phụ' },
  steps: [
    {
      id: 'give-any-chord-its-own-v',
      kind: 'learn',
      title: { en: 'Give any chord its own V', vi: 'Cho mỗi hợp âm một V riêng' },
      text: {
        en: 'V pulls to I. The trick works on other chords too. D pulls to G because D is V in the key of G. In C major we call that D “V of V”, written V/V.',
        vi: 'V hút về I. Mẹo này dùng được cho hợp âm khác. D hút về G vì D là V của giọng G. Ở C trưởng ta gọi hợp âm D đó là "V của V", viết là V/V.',
      },
      music: 'C4+E4+G4 D4+F#4+A4 G3+B3+D4 C4+E4+G4',
      tempoMs: 1100,
    },
    {
      id: 'the-new-note-is-the-clue',
      kind: 'quiz',
      title: { en: 'Plain ii in C is D F A. Which note turns it into V/V?', vi: 'ii bình thường ở giọng C là D F A. Nốt nào biến nó thành V/V?' },
      answer: 'F♯',
      others: ['A♭', 'C♯'],
      explain: { en: 'F♯ sits a half step below G and leans into it.', vi: 'F♯ thấp hơn G nửa cung và bị hút lên G.' },
    },
    {
      id: 'v-of-vi',
      kind: 'learn',
      title: { en: 'V/vi: the sweet push to A minor', vi: 'V/vi: cú đẩy ngọt ngào sang A thứ' },
      text: { en: 'C, E, Am, F. The G♯ inside E leads up to A. You have heard this in countless ballads.', vi: 'C, E, Am, F. Nốt G♯ trong E dẫn lên A. Bạn đã nghe nó trong vô số bài ballad.' },
      music: 'C4+E4+G4 E4+G#4+B4 A3+C4+E4 F4+A4+C5',
      tempoMs: 1100,
    },
    {
      id: 'play-v-of-vi',
      kind: 'play',
      title: { en: 'Play V/vi in C major', vi: 'Chơi V/vi ở giọng C trưởng' },
      text: { en: 'vi is A minor. Go up a fifth from A and build a major chord.', vi: 'vi là A thứ. Từ A đi lên một quãng 5 rồi dựng hợp âm trưởng.' },
      want: 'E4+G#4+B4',
      home: 'E',
      explain: 'E G♯ B → Am.',
    },
    {
      id: 'play-v7-of-iv',
      kind: 'play',
      title: { en: 'Play V7/IV in C major', vi: 'Chơi V7/IV ở giọng C trưởng' },
      text: { en: 'IV is F. A fifth above F is C, so build C7.', vi: 'IV là F. Trên F một quãng 5 là C, vậy hãy dựng C7.' },
      want: 'C4+E4+G4+Bb4',
      home: 'C',
      explain: { en: 'One added B♭ turns home into a push toward F.', vi: 'Chỉ thêm B♭ là nhà biến thành cú đẩy sang F.' },
    },
    {
      id: 'chain-of-fifths',
      kind: 'learn',
      title: { en: 'Chain them and you go round the circle', vi: 'Nối chúng lại là đi quanh vòng tròn quãng 5' },
      text: { en: 'E7, A7, D7, G7, C. Each chord is the V7 of the next one.', vi: 'E7, A7, D7, G7, C. Mỗi hợp âm là V7 của hợp âm kế tiếp.' },
      music: 'E4+G#4+B4+D5 E4+G4+A4+C#5 D4+F#4+A4+C5 D4+F4+G4+B4 C4+E4+G4',
      tempoMs: 1000,
    },
  ],
}
