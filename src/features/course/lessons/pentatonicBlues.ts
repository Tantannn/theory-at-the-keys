import type { Lesson } from '../types'

const C7 = 'C4+E4+G4+Bb4'
const F7 = 'F4+A4+C5+Eb5'
const G7 = 'G4+B4+D5+F5'

export const pentatonicBlues: Lesson = {
  id: 'pentatonic-blues',
  title: { en: 'Pentatonic and blues scales', vi: 'Gam ngũ cung và gam blues' },
  steps: [
    {
      id: 'five-notes-that-never-clash',
      kind: 'learn',
      title: { en: '[Major](major) pentatonic: five notes that rarely clash', vi: 'Ngũ cung [trưởng](major): năm nốt hiếm khi chỏi nhau' },
      text: {
        en: 'Leave out the fourth and seventh of the [major scale](majorScale). No [half steps](halfStep) are left, so almost any order sounds good. Folk music all over the world uses it.',
        vi: 'Bỏ bậc bốn và bậc bảy khỏi [gam trưởng](majorScale). Không còn khoảng [nửa cung](halfStep) nào, nên chơi theo thứ tự nào hầu như cũng êm tai. Dân ca khắp thế giới dùng gam này, trong đó có dân ca Việt Nam.',
      },
      music: 'C4 D4 E4 G4 A4 C5',
      home: 'C',
      picture: { kind: 'ruler' },
    },
    {
      id: 'minor-pentatonic-is-its-relative',
      kind: 'learn',
      title: { en: '[Minor](minor) pentatonic: same notes, [home](homeNote) on A', vi: 'Ngũ cung [thứ](minor): vẫn các nốt đó, [nốt chủ](homeNote) là A' },
      text: {
        en: 'A C D E G. This is the first [scale](scale) most rock and blues players use for solos.',
        vi: 'A C D E G. Đây là [gam](scale) đầu tiên mà hầu hết người chơi rock và blues dùng để solo.',
      },
      music: 'A3 C4 D4 E4 G4 A4',
      home: 'A',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-a-minor-pentatonic',
      kind: 'play',
      title: { en: 'Play A [minor](minor) pentatonic, going up', vi: 'Chơi gam ngũ cung A [thứ](minor) đi lên' },
      text: { en: 'A minor without its second and sixth notes.', vi: 'Gam A thứ, bỏ bậc hai và bậc sáu.' },
      want: 'A3 C4 D4 E4 G4 A4',
      home: 'A',
      explain: 'A C D E G A.',
    },
    {
      id: 'the-blue-note',
      kind: 'learn',
      title: { en: 'Add one note and it is the blues', vi: 'Thêm một nốt là thành blues' },
      text: {
        en: 'E♭, between D and E, is the blue note. Pass through it rather than stopping on it.',
        vi: 'E♭, nằm giữa D và E, là nốt blue. Hãy lướt qua nó thay vì dừng lại.',
      },
      music: 'A3 C4 D4 Eb4 E4 G4 A4',
      home: 'A',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-the-a-blues-scale',
      kind: 'play',
      title: { en: 'Play the A blues [scale](scale), going up', vi: 'Chơi [gam](scale) A blues đi lên' },
      want: 'A3 C4 D4 Eb4 E4 G4 A4',
      home: 'A',
      explain: { en: '[Minor](minor) pentatonic plus the blue note, E♭.', vi: 'Ngũ cung [thứ](minor) cộng nốt blue, E♭.' },
    },
    {
      id: 'the-twelve-bar-blues',
      kind: 'learn',
      title: { en: 'Twelve [bars](bar), three [chords](chord)', vi: 'Mười hai [ô nhịp](bar), ba [hợp âm](chord)' },
      text: {
        en: 'One chord per bar: [I I I I](romanNumeral), IV IV I I, V IV I I. In the blues all three are [seventh chords](seventhChord), and that restless sound is [home](homeNote).',
        vi: 'Mỗi ô một hợp âm: [I I I I](romanNumeral), IV IV I I, V IV I I. Trong blues cả ba đều là [hợp âm bảy](seventhChord), và chính âm thanh bồn chồn đó lại là [hợp âm chủ](homeNote).',
      },
      music: [C7, C7, C7, C7, F7, F7, C7, C7, G7, F7, C7, C7].join(' '),
      home: 'C',
      tempoMs: 900,
    },
    {
      id: 'which-chord-starts-the-last-line',
      kind: 'quiz',
      title: { en: 'Which [chord](chord) starts the last four [bars](bar) of a 12-bar blues?', vi: '[Hợp âm](chord) nào mở đầu bốn [ô nhịp](bar) cuối của blues 12 ô?' },
      answer: 'V',
      others: ['I', 'IV'],
      explain: { en: '[V IV I I](romanNumeral): the tension comes first, then it walks [home](homeNote).', vi: '[V IV I I](romanNumeral): căng trước, rồi đi dần về [hợp âm chủ](homeNote).' },
    },
  ],
}
