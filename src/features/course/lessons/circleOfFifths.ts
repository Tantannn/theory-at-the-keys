import type { Lesson } from '../types'

export const circleOfFifths: Lesson = {
  id: 'circle',
  title: { en: 'The circle of fifths', vi: 'Vòng tròn quãng 5' },
  steps: [
    {
      id: 'go-up-a-fifth-gain-one-sharp',
      kind: 'learn',
      title: { en: 'Go up a fifth, gain one sharp', vi: 'Lên một quãng 5, thêm một dấu thăng' },
      text: {
        en: 'C has none, G has one, D has two. Clockwise adds sharps. Anticlockwise adds flats. Press a key to hear its home chord.',
        vi: 'C không có dấu nào, G có một, D có hai. Đi theo chiều kim đồng hồ thì thêm thăng. Đi ngược lại thì thêm giáng. Bấm một giọng để nghe hợp âm chủ của nó.',
      },
      music: 'C4+E4+G4 G4+B4+D5 D4+F#4+A4',
      picture: { kind: 'circle' },
    },
    {
      id: 'neighbors-sound-good-together',
      kind: 'learn',
      title: { en: 'Neighbors sound good together', vi: 'Hàng xóm nghe hợp nhau' },
      text: {
        en: 'Next door to C are F and G: its IV and V. Next door to any key you find that key’s IV and V.',
        vi: 'Hai bên C là F và G: chính là IV và V của nó. Với giọng nào cũng vậy, hai ô bên cạnh là IV và V.',
      },
      music: 'C4+E4+G4 F4+A4+C5 G4+B4+D5 C4+E4+G4',
      home: 'C',
      picture: { kind: 'circle' },
    },
    {
      id: 'how-many-sharps-does-a-major-have',
      kind: 'quiz',
      title: { en: 'How many sharps does A major have?', vi: 'A trưởng có mấy dấu thăng?' },
      text: {
        en: 'Count clockwise from C: C, G, D, A.',
        vi: 'Đếm theo chiều kim đồng hồ từ C: C, G, D, A.',
      },
      answer: '3',
      others: ['2', '4'],
      explain: {
        en: 'Three moves clockwise, three sharps: F♯ C♯ G♯.',
        vi: 'Ba bước theo chiều kim đồng hồ, ba dấu thăng: F♯ C♯ G♯.',
      },
    },
    {
      id: 'what-are-iv-and-v-in-d',
      kind: 'quiz',
      title: { en: 'What are IV and V in D major?', vi: 'IV và V của D trưởng là gì?' },
      text: { en: 'Look one place either side of D.', vi: 'Nhìn sang hai ô bên cạnh D.' },
      picture: { kind: 'circle' },
      answer: { en: 'G and A', vi: 'G và A' },
      others: [{ en: 'E and F', vi: 'E và F' }, { en: 'C and G', vi: 'C và G' }],
      explain: { en: 'G sits before D and A sits after it.', vi: 'G đứng trước D, A đứng sau D.' },
    },
    {
      id: 'go-up-by-fifths-play-c-g',
      kind: 'play',
      title: { en: 'Go up by fifths: play C, G, D, A, E', vi: 'Đi lên theo quãng 5: chơi C, G, D, A, E' },
      want: 'C4 G4 D5 A4 E5',
      explain: {
        en: 'Each one is home to a key with one more sharp.',
        vi: 'Mỗi nốt là nốt chủ của giọng có thêm một dấu thăng.',
      },
    },
  ],
}
