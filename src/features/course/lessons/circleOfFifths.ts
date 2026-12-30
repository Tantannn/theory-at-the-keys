import type { Lesson } from '../types'

export const circleOfFifths: Lesson = {
  id: 'circle',
  title: { en: 'The circle of fifths', vi: 'Vòng tròn quãng 5' },
  steps: [
    {
      id: 'go-up-a-fifth-gain-one-sharp',
      kind: 'learn',
      title: { en: 'Go up a [fifth](fifth), gain one [sharp](sharp)', vi: 'Lên một [quãng 5](fifth), thêm một [dấu thăng](sharp)' },
      text: {
        en: 'C has none, G has one, D has two. Clockwise adds sharps. Anticlockwise adds [flats](flat). Press a key to hear its home [chord](chord).',
        vi: 'C không có dấu nào, G có một, D có hai. Đi theo chiều kim đồng hồ thì thêm dấu thăng. Đi ngược lại thì thêm [dấu giáng](flat). Bấm một giọng để nghe [hợp âm](chord) chủ của nó.',
      },
      music: 'C4+E4+G4 G4+B4+D5 D4+F#4+A4',
      picture: { kind: 'circle' },
    },
    {
      id: 'neighbors-sound-good-together',
      kind: 'learn',
      title: { en: 'Neighbors sound good together', vi: 'Các giọng cạnh nhau nghe hợp nhau' },
      text: {
        en: 'Next door to C are F and G: its [IV](romanNumeral) and V. Next door to any key you find that [key](musicKey)’s IV and V.',
        vi: 'Hai bên C là F và G: chính là [IV](romanNumeral) và V của nó. Với [giọng](musicKey) nào cũng vậy, hai ô bên cạnh là IV và V.',
      },
      music: 'C4+E4+G4 F4+A4+C5 G4+B4+D5 C4+E4+G4',
      home: 'C',
      picture: { kind: 'circle' },
    },
    {
      id: 'how-many-sharps-does-a-major-have',
      kind: 'quiz',
      title: { en: 'How many [sharps](sharp) does A [major](major) have?', vi: 'A [trưởng](major) có mấy [dấu thăng](sharp)?' },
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
      title: { en: 'What are [IV](romanNumeral) and V in D [major](major)?', vi: '[IV](romanNumeral) và V của D [trưởng](major) là gì?' },
      text: { en: 'Look one place either side of D.', vi: 'Nhìn sang hai ô bên cạnh D.' },
      picture: { kind: 'circle' },
      answer: { en: 'G and A', vi: 'G và A' },
      others: [{ en: 'E and F', vi: 'E và F' }, { en: 'C and G', vi: 'C và G' }],
      explain: { en: 'G sits before D and A sits after it.', vi: 'G đứng trước D, A đứng sau D.' },
    },
    {
      id: 'go-up-by-fifths-play-c-g',
      kind: 'play',
      title: { en: 'Start on C and climb by [fifths](fifth), five notes in all', vi: 'Bắt đầu từ C, đi lên theo [quãng 5](fifth), tất cả năm nốt' },
      text: {
        en: 'From each note, count 7 [half steps](halfStep) up to find the next. This walks clockwise round the circle. Any [octave](octave) is fine.',
        vi: 'Từ mỗi nốt, đếm lên 7 [nửa cung](halfStep) để tìm nốt kế tiếp. Đó là đi theo chiều kim đồng hồ quanh vòng tròn. [Quãng 8](octave) nào cũng được.',
      },
      want: 'C4 G4 D5 A4 E5',
      explain: {
        en: 'C G D A E. Each one is [home](homeNote) to a [key](musicKey) with one more [sharp](sharp).',
        vi: 'C G D A E. Mỗi nốt là [nốt chủ](homeNote) của [giọng](musicKey) có thêm một [dấu thăng](sharp).',
      },
    },
  ],
}
