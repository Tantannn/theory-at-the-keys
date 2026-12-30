import type { Lesson } from '../types'

export const halfAndWholeSteps: Lesson = {
  id: 'steps',
  title: { en: 'Half steps and whole steps', vi: 'Nửa cung và một cung' },
  steps: [
    {
      id: 'the-smallest-move-is-a-half-step',
      kind: 'learn',
      title: { en: 'The smallest move is a [half step](halfStep)', vi: 'Bước nhỏ nhất là [nửa cung](halfStep)' },
      text: {
        en: 'Go from any key to the very next key, black or white. That is a half step. C to C♯ is one.',
        vi: 'Đi từ một phím bất kỳ sang phím ngay sát nó, đen hay trắng đều được. Đó là nửa cung. Từ C lên C♯ là nửa cung. Ứng dụng gọi nốt bằng chữ cái: C D E F G A B là Đô Rê Mi Fa Sol La Si.',
      },
      music: 'C4 C#4',
      picture: { kind: 'ruler' },
      onGuitar: {
        text: {
          en: 'Go from any fret to the very next fret. That is a half step. C to C♯ is one.',
          vi: 'Đi từ một phím bất kỳ sang phím ngay sát nó. Đó là nửa cung. Từ C lên C♯ là nửa cung. Ứng dụng gọi nốt bằng chữ cái: C D E F G A B là Đô Rê Mi Fa Sol La Si.',
        },
      },
    },
    {
      id: 'two-half-steps-make-a-whole-step',
      kind: 'learn',
      title: { en: 'Two [half steps](halfStep) make a [whole step](wholeStep)', vi: 'Hai [nửa cung](halfStep) thành [một cung](wholeStep)' },
      text: {
        en: 'A whole step skips exactly one key. C to D skips the black key between them.',
        vi: 'Đi một cung là bỏ qua đúng một phím. Từ C lên D, bạn bỏ qua phím đen nằm giữa.',
      },
      music: 'C4 D4',
      picture: { kind: 'ruler' },
      onGuitar: {
        text: {
          en: 'A whole step is two frets. C to D skips the fret between them.',
          vi: 'Một cung là hai phím. Từ C lên D, bạn bỏ qua phím nằm giữa.',
        },
      },
    },
    {
      id: 'two-pairs-of-white-keys-are-only',
      kind: 'learn',
      title: {
        en: 'Two pairs of white keys are only a [half step](halfStep) apart',
        vi: 'Có hai cặp phím trắng chỉ cách nhau [nửa cung](halfStep)',
      },
      text: {
        en: 'E–F and B–C have no black key between them. Almost everything in theory grows from this uneven spacing.',
        vi: 'Giữa E–F và B–C không có phím đen. Gần như mọi thứ trong nhạc lý đều bắt nguồn từ khoảng cách không đều này.',
      },
      music: 'E4 F4 B4 C5',
      picture: { kind: 'ruler' },
      onGuitar: {
        title: {
          en: 'Two pairs of letters are only a [half step](halfStep) apart',
          vi: 'Có hai cặp chữ cái chỉ cách nhau [nửa cung](halfStep)',
        },
        text: {
          en: 'E–F and B–C are one fret apart. Every other pair of letters is two frets apart. Almost everything in theory grows from this uneven spacing.',
          vi: 'E–F và B–C cách nhau một phím. Các cặp chữ cái còn lại cách nhau hai phím. Gần như mọi thứ trong nhạc lý đều bắt nguồn từ khoảng cách không đều này.',
        },
      },
    },
    {
      id: 'how-far-is-b-to-c',
      kind: 'quiz',
      title: { en: 'How far is B to C?', vi: 'B cách C bao xa?' },
      answer: { en: 'A half step', vi: 'Nửa cung' },
      others: [{ en: 'A whole step', vi: 'Một cung' }],
      explain: {
        en: 'No key sits between them, so it is a [half step](halfStep).',
        vi: 'Giữa hai nốt không có phím nào, nên đó là [nửa cung](halfStep).',
      },
      onGuitar: {
        explain: {
          en: 'They are one fret apart, so it is a [half step](halfStep).',
          vi: 'Hai nốt cách nhau một phím, nên đó là [nửa cung](halfStep).',
        },
      },
    },
    {
      id: 'play-e-then-the-key-a-whole',
      kind: 'play',
      title: {
        en: 'Play E, then the key a [whole step](wholeStep) above it',
        vi: 'Chơi E, rồi chơi phím cao hơn [một cung](wholeStep)',
      },
      text: {
        en: 'Skip exactly one key. Count black keys too.',
        vi: 'Bỏ qua đúng một phím. Nhớ đếm cả phím đen.',
      },
      want: 'E4 F#4',
      explain: { en: 'E to F♯. F is the key you skipped.', vi: 'Từ E lên F♯. F là phím bạn đã bỏ qua.' },
      onGuitar: {
        title: {
          en: 'Play E, then the note a [whole step](wholeStep) above it',
          vi: 'Chơi E, rồi chơi nốt cao hơn [một cung](wholeStep)',
        },
        text: {
          en: 'Go up two frets.',
          vi: 'Đi lên hai phím.',
        },
        explain: {
          en: 'E to F♯. F is the fret you skipped.',
          vi: 'Từ E lên F♯. F là phím bạn đã bỏ qua.',
        },
      },
    },
    {
      id: 'sharp-means-up-flat-means-down',
      kind: 'learn',
      title: { en: '[Sharp](sharp) means up, [flat](flat) means down', vi: '[Thăng](sharp) là lên, [giáng](flat) là xuống' },
      text: {
        en: 'A sharp (♯) raises a note by a [half step](halfStep). A flat (♭) lowers it. So one black key has two names: C♯ and D♭. The next lesson shows how to choose.',
        vi: 'Dấu thăng (♯) nâng nốt lên [nửa cung](halfStep). Dấu giáng (♭) hạ nốt xuống nửa cung. Vì vậy một phím đen có hai tên: C♯ và D♭. Bài sau sẽ chỉ cách chọn tên.',
      },
      music: 'C#4 Db4',
      onGuitar: {
        text: {
          en: 'A sharp (♯) raises a note by one fret. A flat (♭) lowers it by one. So the fret between C and D has two names: C♯ and D♭. A later lesson shows how to choose.',
          vi: 'Dấu thăng (♯) nâng nốt lên một phím. Dấu giáng (♭) hạ nốt xuống một phím. Vì vậy phím nằm giữa C và D có hai tên: C♯ và D♭. Một bài sau sẽ chỉ cách chọn tên.',
        },
      },
    },
  ],
}
