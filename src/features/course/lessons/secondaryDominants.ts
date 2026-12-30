import type { Lesson } from '../types'

export const secondaryDominants: Lesson = {
  id: 'secondary-dominants',
  title: { en: 'Secondary dominants', vi: 'Hợp âm át phụ' },
  steps: [
    {
      id: 'give-any-chord-its-own-v',
      kind: 'learn',
      title: { en: 'Give any [chord](chord) its own [V](romanNumeral)', vi: 'Cho mỗi [hợp âm](chord) một [V](romanNumeral) riêng' },
      text: {
        en: 'V pulls to I. The trick works on other chords too. D pulls to G because D is V in the [key](musicKey) of G. In C [major](major) we call that D “V of V”, written [V/V](secondaryDominant).',
        vi: 'V hút về I. Mẹo này dùng được cho hợp âm khác. D hút về G vì D là V của [giọng](musicKey) G. Ở C [trưởng](major) ta gọi hợp âm D đó là "V của V", viết là [V/V](secondaryDominant).',
      },
      music: 'C4+E4+G4 D4+F#4+A4 G3+B3+D4 C4+E4+G4',
      tempoMs: 1100,
    },
    {
      id: 'the-new-note-is-the-clue',
      kind: 'quiz',
      title: { en: 'Plain [ii](romanNumeral) in C is D F A. Which note turns it into [V/V](secondaryDominant)?', vi: '[ii](romanNumeral) bình thường ở giọng C là D F A. Nốt nào biến nó thành [V/V](secondaryDominant)?' },
      answer: 'F♯',
      others: ['A♭', 'C♯'],
      explain: { en: 'F♯ sits a [half step](halfStep) below G and leans into it.', vi: 'F♯ thấp hơn G [nửa cung](halfStep) và bị hút lên G.' },
    },
    {
      id: 'v-of-vi',
      kind: 'learn',
      title: { en: '[V/vi](secondaryDominant): the sweet push to A [minor](minor)', vi: '[V/vi](secondaryDominant): cú đẩy ngọt ngào sang A [thứ](minor)' },
      text: { en: 'C, E, Am, F. The G♯ inside E leads up to A. You have heard this in countless ballads.', vi: 'C, E, Am, F. Nốt G♯ trong E dẫn lên A. Bạn đã nghe nó trong vô số bài ballad.' },
      music: 'C4+E4+G4 E4+G#4+B4 A3+C4+E4 F4+A4+C5',
      tempoMs: 1100,
    },
    {
      id: 'play-v-of-vi',
      kind: 'play',
      title: { en: 'Play [V/vi](secondaryDominant) in C [major](major)', vi: 'Chơi [V/vi](secondaryDominant) ở giọng C [trưởng](major)' },
      text: { en: '[vi](romanNumeral) is A [minor](minor). Go up a [fifth](fifth) from A and build a major [chord](chord).', vi: '[vi](romanNumeral) là A [thứ](minor). Từ A đi lên một [quãng 5](fifth) rồi dựng [hợp âm](chord) trưởng.' },
      want: 'E4+G#4+B4',
      home: 'E',
      explain: 'E G♯ B → Am.',
    },
    {
      id: 'play-v7-of-iv',
      kind: 'play',
      title: { en: 'Play [V7/IV](secondaryDominant) in C [major](major)', vi: 'Chơi [V7/IV](secondaryDominant) ở giọng C [trưởng](major)' },
      text: { en: '[IV](romanNumeral) is F. A [fifth](fifth) above F is C, so build C7.', vi: '[IV](romanNumeral) là F. Trên F một [quãng 5](fifth) là C, vậy hãy dựng C7.' },
      want: 'C4+E4+G4+Bb4',
      home: 'C',
      explain: { en: 'One added B♭ turns [home](homeNote) into a push toward F.', vi: 'Chỉ thêm B♭ là [hợp âm chủ](homeNote) biến thành cú đẩy sang F.' },
    },
    {
      id: 'chain-of-fifths',
      kind: 'learn',
      title: { en: 'Chain them and you go round the circle', vi: 'Nối chúng lại là đi quanh vòng tròn quãng 5' },
      text: { en: 'E7, A7, D7, G7, C. Each [chord](chord) is the [V7](romanNumeral) of the next one.', vi: 'E7, A7, D7, G7, C. Mỗi [hợp âm](chord) là [V7](romanNumeral) của hợp âm kế tiếp.' },
      music: 'E4+G#4+B4+D5 E4+G4+A4+C#5 D4+F#4+A4+C5 D4+F4+G4+B4 C4+E4+G4',
      tempoMs: 1000,
    },
  ],
}
