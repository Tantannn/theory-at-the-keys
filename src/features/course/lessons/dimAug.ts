import type { Lesson } from '../types'

export const dimAug: Lesson = {
  id: 'dim-aug',
  title: { en: 'Diminished and augmented chords', vi: 'Hợp âm giảm và hợp âm tăng' },
  steps: [
    {
      id: 'diminished-is-3-and-3',
      kind: 'learn',
      title: { en: 'Diminished: 3 half steps, then 3 more', vi: 'Giảm: 3 nửa cung, rồi thêm 3' },
      text: {
        en: 'Take a minor chord and lower its top note by a half step. The fifth shrinks, so the chord sounds tense. It is written B° or Bdim.',
        vi: 'Lấy hợp âm thứ rồi hạ nốt trên cùng nửa cung. Quãng 5 co lại nên hợp âm nghe căng. Ký hiệu là B° hoặc Bdim.',
      },
      music: 'B3+D4+F#4 B3+D4+F4',
      home: 'B',
      tempoMs: 1200,
    },
    {
      id: 'augmented-is-4-and-4',
      kind: 'learn',
      title: { en: 'Augmented: 4 half steps, then 4 more', vi: 'Tăng: 4 nửa cung, rồi thêm 4' },
      text: {
        en: 'Take a major chord and raise its top note by a half step. It floats, as if waiting for something. It is written C+ or Caug.',
        vi: 'Lấy hợp âm trưởng rồi nâng nốt trên cùng nửa cung. Nghe lơ lửng như đang chờ điều gì. Ký hiệu là C+ hoặc Caug.',
      },
      music: 'C4+E4+G4 C4+E4+G#4',
      home: 'C',
      tempoMs: 1200,
    },
    {
      id: 'build-d-diminished',
      kind: 'play',
      title: { en: 'Build D diminished', vi: 'Dựng hợp âm D giảm' },
      text: { en: 'From D: 3 half steps, then 3.', vi: 'Từ D: 3 nửa cung, rồi 3.' },
      want: 'D4+F4+Ab4',
      home: 'D',
      explain: 'D F A♭.',
    },
    {
      id: 'build-f-augmented',
      kind: 'play',
      title: { en: 'Build F augmented', vi: 'Dựng hợp âm F tăng' },
      text: { en: 'From F: 4 half steps, then 4.', vi: 'Từ F: 4 nửa cung, rồi 4.' },
      want: 'F4+A4+C#5',
      home: 'F',
      explain: 'F A C♯.',
    },
    {
      id: 'tense-or-floating',
      kind: 'quiz',
      title: { en: 'Diminished or augmented?', vi: 'Giảm hay tăng?' },
      ear: 'G3+B3+D#4',
      answer: { en: 'Augmented: wide and floating', vi: 'Tăng: rộng và lơ lửng' },
      others: [{ en: 'Diminished: tight and tense', vi: 'Giảm: chật và căng' }],
      explain: { en: 'That was G B D♯, two major thirds.', vi: 'Đó là G B D♯, hai quãng 3 trưởng.' },
    },
  ],
}
