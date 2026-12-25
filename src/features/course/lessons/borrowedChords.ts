import type { Lesson } from '../types'

export const borrowedChords: Lesson = {
  id: 'borrowed-chords',
  title: { en: 'Borrowed chords', vi: 'Hợp âm vay mượn' },
  steps: [
    {
      id: 'borrow-from-the-minor-twin',
      kind: 'learn',
      title: { en: 'A major key can borrow from its minor twin', vi: 'Giọng trưởng có thể mượn từ giọng thứ cùng tên' },
      text: {
        en: 'C major and C minor share a home, so chords can cross over. F turns into Fm, a sad shade just before home. This is also called modal interchange.',
        vi: 'C trưởng và C thứ có chung nốt chủ, nên hợp âm có thể qua lại. F đổi thành Fm, một thoáng buồn ngay trước khi về nhà. Cách này còn gọi là trao đổi điệu thức.',
      },
      music: 'C4+E4+G4 F4+A4+C5 F4+Ab4+C5 C4+E4+G4',
      tempoMs: 1100,
    },
    {
      id: 'play-the-borrowed-four',
      kind: 'play',
      title: { en: 'Play the borrowed iv in C major', vi: 'Chơi iv vay mượn ở giọng C trưởng' },
      text: { en: 'F major with its middle note a half step lower.', vi: 'F trưởng với nốt giữa hạ nửa cung.' },
      want: 'F4+Ab4+C5',
      home: 'F',
      explain: { en: 'F A♭ C. The A♭ comes from C minor and slides down to G.', vi: 'F A♭ C. A♭ đến từ C thứ và trượt xuống G.' },
    },
    {
      id: 'flat-six-flat-seven-one',
      kind: 'learn',
      title: { en: '♭VI ♭VII I: the heroic ending', vi: '♭VI ♭VII I: đoạn kết hào hùng' },
      text: {
        en: 'A♭, B♭, C. The flat sign means the chord starts a half step below the major scale’s own note. Rock, films and games use this climb.',
        vi: 'A♭, B♭, C. Dấu giáng nghĩa là hợp âm bắt đầu thấp hơn nốt của gam trưởng nửa cung. Nhạc rock, phim và game hay dùng đoạn đi lên này.',
      },
      music: 'Ab3+C4+Eb4 Bb3+D4+F4 C4+E4+G4',
      tempoMs: 1000,
    },
    {
      id: 'which-chord-is-borrowed',
      kind: 'quiz',
      title: { en: 'C, B♭, F, C. Which chord is borrowed in C major?', vi: 'C, B♭, F, C. Ở giọng C trưởng, hợp âm nào là vay mượn?' },
      answer: 'B♭',
      others: ['F', 'C'],
      explain: { en: 'C major has B, not B♭. ♭VII is borrowed.', vi: 'C trưởng có B, không có B♭. ♭VII là hợp âm vay mượn.' },
    },
    {
      id: 'end-minor-on-major',
      kind: 'learn',
      title: { en: 'It works the other way: end a minor piece on major', vi: 'Chiều ngược lại cũng được: kết bài thứ bằng hợp âm trưởng' },
      text: { en: 'Am, Dm, E, then A major with C♯. The sudden light at the end is called a Picardy third.', vi: 'Am, Dm, E, rồi A trưởng với C♯. Ánh sáng bất ngờ ở cuối gọi là quãng 3 Picardy.' },
      music: 'A3+C4+E4 D4+F4+A4 E4+G#4+B4 A3+C#4+E4',
      tempoMs: 1100,
    },
  ],
}
