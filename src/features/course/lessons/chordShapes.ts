import type { Lesson } from '../types'

export const chordShapes: Lesson = {
  id: 'chord-shapes',
  title: { en: 'What is inside a chord shape', vi: 'Bên trong một thế bấm hợp âm' },
  instrument: 'guitar',
  steps: [
    {
      id: 'shape-repeats-three-notes',
      kind: 'learn',
      title: { en: 'A shape repeats the same three notes', vi: 'Một thế bấm lặp lại đúng ba nốt' },
      text: {
        en: 'Open C [major](major) rings five strings, but only C, E and G. C and E appear twice.',
        vi: 'Hợp âm C [trưởng](major) thế mở dùng năm dây, nhưng chỉ gồm ba nốt C, E và G. C và E xuất hiện hai lần.',
      },
      music: 'C4+E4+G4+C5+E5',
      home: 'C',
    },
    {
      id: 'major-to-minor-one-finger',
      kind: 'learn',
      title: { en: '[Major](major) to [minor](minor) is one finger', vi: 'Từ [trưởng](major) sang [thứ](minor) chỉ cần dời một ngón' },
      text: {
        en: 'A major to A minor: only C♯ moves, down one fret to C. That note is the [third](third).',
        vi: 'Từ A trưởng sang A thứ: chỉ nốt C♯ di chuyển, xuống một phím thành C. Nốt đó là nốt [quãng 3](third).',
      },
      music: 'A3+E4+A4+C#5+E5 A3+E4+A4+C5+E5',
      home: 'A',
      tempoMs: 1300,
    },
    {
      id: 'find-the-third-in-e-major',
      kind: 'quiz',
      title: { en: 'Open E [major](major) is E B E G♯ B E. Which is the [third](third)?', vi: 'E [trưởng](major) thế mở là E B E G♯ B E. Đâu là nốt [quãng 3](third)?' },
      answer: 'G♯',
      others: ['B', 'E'],
      explain: { en: 'E, skip F♯, G♯. Lower it one fret and you have E [minor](minor).', vi: 'E, bỏ F♯, đến G♯. Hạ nó một phím là có E [thứ](minor).' },
    },
    {
      id: 'barre-moves-one-shape',
      kind: 'learn',
      title: { en: 'A [barre chord](barreChord) is a shape that moves', vi: '[Hợp âm chặn](barreChord) là một thế bấm có thể di chuyển' },
      text: {
        en: 'Slide open E [major](major) up one fret and lay a finger across all strings. Every note rises a [half step](halfStep), so E becomes F.',
        vi: 'Trượt thế E [trưởng](major) mở lên một phím và đặt một ngón chặn hết các dây. Mọi nốt đều lên [nửa cung](halfStep), nên E thành F.',
      },
      music: 'E3+B3+E4+G#4+B4+E5 F3+C4+F4+A4+C5+F5',
      tempoMs: 1300,
    },
    {
      id: 'move-the-f-barre-two-frets',
      kind: 'quiz',
      title: { en: 'Move the F shape up two frets. Which [chord](chord) is it?', vi: 'Dời thế F lên hai phím. Đó là [hợp âm](chord) nào?' },
      answer: { en: 'G major', vi: 'G trưởng' },
      others: [
        { en: 'F♯ major', vi: 'F♯ trưởng' },
        { en: 'A major', vi: 'A trưởng' },
      ],
      explain: { en: 'Two frets are a [whole step](wholeStep), and F to G is a whole step.', vi: 'Hai phím là [một cung](wholeStep), và F đến G là một cung.' },
    },
    {
      id: 'play-the-notes-of-g-major',
      kind: 'play',
      title: { en: 'Play the three notes inside G [major](major)', vi: 'Chơi ba nốt có trong G [trưởng](major)' },
      text: { en: 'Any strings, any order.', vi: 'Dây nào, thứ tự nào cũng được.' },
      want: 'G3+B3+D4',
      home: 'G',
      explain: { en: 'G B D. Every G major shape is made of these.', vi: 'G B D. Mọi thế bấm G trưởng đều gồm các nốt này.' },
    },
  ],
}
