import type { Lesson } from '../types'

export const borrowedChords: Lesson = {
  id: 'borrowed-chords',
  title: { en: 'Borrowed chords', vi: 'Hợp âm vay mượn' },
  steps: [
    {
      id: 'borrow-from-the-minor-twin',
      kind: 'learn',
      title: { en: 'A [major](major) [key](musicKey) can borrow from its [minor](minor) twin', vi: '[Giọng](musicKey) [trưởng](major) có thể mượn từ giọng [thứ](minor) cùng tên' },
      text: {
        en: 'C major and C minor share a [home](homeNote), so [chords](chord) can cross over. F turns into Fm, a sad shade just before home. This is also called modal interchange.',
        vi: 'C trưởng và C thứ có chung [nốt chủ](homeNote), nên [hợp âm](chord) có thể mượn qua lại. F đổi thành Fm, một thoáng buồn ngay trước khi về hợp âm chủ. Cách này còn gọi là trao đổi điệu thức.',
      },
      music: 'C4+E4+G4 F4+A4+C5 F4+Ab4+C5 C4+E4+G4',
      tempoMs: 1100,
    },
    {
      id: 'play-the-borrowed-four',
      kind: 'play',
      title: { en: 'Play the [borrowed](borrowedChord) [iv](romanNumeral) in C [major](major)', vi: 'Chơi [iv](romanNumeral) [vay mượn](borrowedChord) ở giọng C [trưởng](major)' },
      text: { en: 'F major with its middle note a [half step](halfStep) lower.', vi: 'F trưởng với nốt giữa hạ [nửa cung](halfStep).' },
      want: 'F4+Ab4+C5',
      home: 'F',
      explain: { en: 'F A♭ C. The A♭ comes from C [minor](minor) and slides down to G.', vi: 'F A♭ C. A♭ đến từ C [thứ](minor) và trượt xuống G.' },
    },
    {
      id: 'flat-six-flat-seven-one',
      kind: 'learn',
      title: { en: '[♭VI ♭VII I](romanNumeral): the heroic ending', vi: '[♭VI ♭VII I](romanNumeral): đoạn kết hào hùng' },
      text: {
        en: 'A♭, B♭, C. The [flat](flat) sign means the [chord](chord) starts a [half step](halfStep) below the [major scale](majorScale)’s own note. Rock, films and games use this climb.',
        vi: 'A♭, B♭, C. [Dấu giáng](flat) nghĩa là [hợp âm](chord) bắt đầu thấp hơn nốt của [gam trưởng](majorScale) [nửa cung](halfStep). Nhạc rock, phim và game hay dùng đoạn đi lên này.',
      },
      music: 'Ab3+C4+Eb4 Bb3+D4+F4 C4+E4+G4',
      tempoMs: 1000,
    },
    {
      id: 'which-chord-is-borrowed',
      kind: 'quiz',
      title: { en: 'C, B♭, F, C. Which [chord](chord) is [borrowed](borrowedChord) in C [major](major)?', vi: 'C, B♭, F, C. Ở giọng C [trưởng](major), [hợp âm](chord) nào là [vay mượn](borrowedChord)?' },
      answer: 'B♭',
      others: ['F', 'C'],
      explain: { en: 'C major has B, not B♭. [♭VII](romanNumeral) is borrowed.', vi: 'C trưởng có B, không có B♭. [♭VII](romanNumeral) là hợp âm vay mượn.' },
    },
    {
      id: 'end-minor-on-major',
      kind: 'learn',
      title: { en: 'It works the other way: end a [minor](minor) piece on [major](major)', vi: 'Chiều ngược lại cũng được: kết bài [thứ](minor) bằng hợp âm [trưởng](major)' },
      text: { en: 'Am, Dm, E, then A major with C♯. The sudden light at the end is called a Picardy [third](third).', vi: 'Am, Dm, E, rồi A trưởng với C♯. Ánh sáng bất ngờ ở cuối gọi là [quãng 3](third) Picardy.' },
      music: 'A3+C4+E4 D4+F4+A4 E4+G#4+B4 A3+C#4+E4',
      tempoMs: 1100,
    },
  ],
}
