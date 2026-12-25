import type { Lesson } from '../types'

export const majorScale: Lesson = {
  id: 'major-scale',
  title: { en: 'The major scale', vi: 'Gam trưởng' },
  steps: [
    {
      id: 'a-major-scale-is-a-pattern-of',
      kind: 'learn',
      title: { en: 'A major scale is a pattern of steps', vi: 'Gam trưởng là một công thức khoảng cách' },
      text: {
        en: 'Whole, whole, half, whole, whole, whole, half. From C, that pattern lands on the white keys only.',
        vi: 'Một, một, nửa, một, một, một, nửa (cung). Bắt đầu từ C, công thức này chỉ rơi vào phím trắng.',
      },
      music: 'C4 D4 E4 F4 G4 A4 B4 C5',
      home: 'C',
      picture: { kind: 'ruler' },
      onGuitar: {
        text: {
          en: 'Whole, whole, half, whole, whole, whole, half. From C, that pattern needs no sharps or flats.',
          vi: 'Một, một, nửa, một, một, một, nửa (cung). Bắt đầu từ C, công thức này không cần dấu thăng hay giáng nào.',
        },
      },
    },
    {
      id: 'play-c-major-going-up',
      kind: 'play',
      title: { en: 'Play C major, going up', vi: 'Chơi gam C trưởng đi lên' },
      text: {
        en: 'Eight notes, C to C. Listen for the two half steps.',
        vi: 'Tám nốt, từ C đến C. Hãy lắng nghe hai chỗ nửa cung.',
      },
      want: 'C4 D4 E4 F4 G4 A4 B4 C5',
      home: 'C',
      explain: { en: 'That is the sound of “major”.', vi: 'Đó chính là màu sắc “trưởng”.' },
    },
    {
      id: 'start-on-g-and-the-pattern-needs',
      kind: 'learn',
      title: {
        en: 'Start on G and the pattern needs a black key',
        vi: 'Bắt đầu từ G thì cần một phím đen',
      },
      text: {
        en: 'The step before the last G must be a half step. F is too far away, so it becomes F♯.',
        vi: 'Bước ngay trước nốt G cuối phải là nửa cung. F ở quá xa, nên nó thành F♯.',
      },
      music: 'G4 A4 B4 C5 D5 E5 F#5 G5',
      home: 'G',
      picture: { kind: 'ruler' },
      onGuitar: {
        title: {
          en: 'Start on G and the pattern needs a sharp',
          vi: 'Bắt đầu từ G thì cần một dấu thăng',
        },
      },
    },
    {
      id: 'now-play-g-major',
      kind: 'play',
      title: { en: 'Now play G major', vi: 'Giờ chơi gam G trưởng' },
      text: { en: 'Same pattern, new starting note.', vi: 'Vẫn công thức đó, chỉ khác nốt bắt đầu.' },
      want: 'G4 A4 B4 C5 D5 E5 F#5 G5',
      home: 'G',
      explain: {
        en: 'One pattern gives you all twelve major scales.',
        vi: 'Một công thức cho bạn cả mười hai gam trưởng.',
      },
    },
    {
      id: 'each-letter-gets-used-once',
      kind: 'learn',
      title: { en: 'Each letter gets used once', vi: 'Mỗi chữ cái chỉ dùng một lần' },
      text: {
        en: 'This is how you choose between a sharp and a flat. F major already has an A, so its black key is called B♭, never A♯.',
        vi: 'Đây là cách chọn giữa thăng và giáng. Gam F trưởng đã có A, nên phím đen của nó gọi là B♭, không bao giờ là A♯.',
      },
      music: 'F4 G4 A4 Bb4 C5 D5 E5 F5',
      home: 'F',
      picture: { kind: 'ruler' },
      onGuitar: {
        text: {
          en: 'This is how you choose between a sharp and a flat. F major already has an A, so the next note is called B♭, never A♯.',
          vi: 'Đây là cách chọn giữa thăng và giáng. Gam F trưởng đã có A, nên nốt kế tiếp gọi là B♭, không bao giờ là A♯.',
        },
      },
    },
    {
      id: 'which-black-keys-does-d-major-use',
      kind: 'quiz',
      title: { en: 'Which black keys does D major use?', vi: 'Gam D trưởng dùng những phím đen nào?' },
      text: {
        en: 'Work it out from D: whole, whole, half, whole, whole, whole, half.',
        vi: 'Tính từ D: một, một, nửa, một, một, một, nửa.',
      },
      answer: { en: 'F♯ and C♯', vi: 'F♯ và C♯' },
      others: [{ en: 'F♯ only', vi: 'Chỉ F♯' }, { en: 'G♭ and D♭', vi: 'G♭ và D♭' }],
      explain: {
        en: 'D E F♯ G A B C♯ D. Every letter appears once.',
        vi: 'D E F♯ G A B C♯ D. Mỗi chữ cái xuất hiện một lần.',
      },
      onGuitar: {
        title: {
          en: 'Which sharps does D major use?',
          vi: 'Gam D trưởng dùng những dấu thăng nào?',
        },
      },
    },
  ],
}
