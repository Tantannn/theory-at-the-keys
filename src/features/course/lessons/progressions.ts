import type { Lesson } from '../types'

export const progressions: Lesson = {
  id: 'progressions',
  title: { en: 'Why chords move', vi: 'Vì sao hợp âm chuyển động' },
  steps: [
    {
      id: 'i-is-home-iv-leaves-v-wants',
      kind: 'learn',
      title: { en: '[I](romanNumeral) is [home](homeNote), IV leaves, V wants to return', vi: '[I](romanNumeral) là [hợp âm chủ](homeNote), IV rời đi, V muốn quay về' },
      text: {
        en: 'The V [chord](chord) contains the note just below home. It leans toward I. That pull drives most of the music you know.',
        vi: '[Hợp âm](chord) V chứa nốt ngay dưới nốt chủ, nên nó bị hút về I. Lực hút đó dẫn dắt hầu hết âm nhạc bạn từng nghe.',
      },
      music: 'C4+E4+G4 F4+A4+C5 G4+B4+D5 C4+E4+G4',
      home: 'C',
      tempoMs: 900,
    },
    {
      id: 'did-these-chords-make-it-home',
      kind: 'quiz',
      title: { en: 'Did these [chords](chord) make it [home](homeNote)?', vi: 'Các [hợp âm](chord) này đã về đến [hợp âm chủ](homeNote) chưa?' },
      ear: 'C4+E4+G4 F4+A4+C5 G4+B4+D5',
      answer: { en: 'No, they stop on V', vi: 'Chưa, chúng dừng ở V' },
      others: [{ en: 'Yes, they end on I', vi: 'Rồi, chúng kết ở I' }],
      explain: {
        en: 'They stop on G [major](major), the [V](romanNumeral) chord, still leaning toward C.',
        vi: 'Chúng dừng ở G [trưởng](major), hợp âm [V](romanNumeral), vẫn đang bị hút về C.',
      },
    },
    {
      id: 'four-chords-thousands-of-songs',
      kind: 'learn',
      title: { en: 'Four [chords](chord), thousands of songs', vi: 'Bốn [hợp âm](chord), hàng nghìn bài hát' },
      text: {
        en: '[I V vi IV](romanNumeral). In C that is C, G, Am, F. You have probably played it already.',
        vi: '[I V vi IV](romanNumeral). Ở giọng C là C, G, Am, F. Rất có thể bạn đã chơi tiến trình này rồi.',
      },
      music: 'C4+E4+G4 G4+B4+D5 A4+C5+E5 F4+A4+C5',
      home: 'C',
      tempoMs: 900,
    },
    {
      id: 'play-the-roots-of-i-v-vi',
      kind: 'play',
      title: { en: 'Play the [roots](root) of [I V vi IV](romanNumeral) in C', vi: 'Chơi [nốt gốc](root) của [I V vi IV](romanNumeral) ở giọng C' },
      text: {
        en: 'Just the bottom note of each [chord](chord), in order.',
        vi: 'Chỉ nốt gốc của mỗi [hợp âm](chord), theo thứ tự.',
      },
      want: 'C4 G4 A4 F4',
      home: 'C',
      explain: 'C G A F.',
    },
    {
      id: 'you-are-on-v-which-chord-feels',
      kind: 'quiz',
      title: {
        en: 'You are on [V](romanNumeral). Which [chord](chord) feels most like an arrival?',
        vi: 'Bạn đang ở [V](romanNumeral). [Hợp âm](chord) nào nghe giống đích đến nhất?',
      },
      answer: 'I',
      others: ['ii', 'IV'],
      explain: {
        en: 'V to I is the strongest pull in a [key](musicKey).',
        vi: 'V về I là lực hút mạnh nhất trong một [giọng](musicKey).',
      },
    },
  ],
}
