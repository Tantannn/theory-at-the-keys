import type { Lesson } from '../types'

export const inversions: Lesson = {
  id: 'inversions',
  title: { en: 'Inversions', vi: 'Thể đảo' },
  steps: [
    {
      id: 'same-notes-different-note-at-the-bottom',
      kind: 'learn',
      title: { en: 'Same notes, different note at the bottom', vi: 'Vẫn các nốt đó, khác nốt dưới cùng' },
      text: {
        en: 'C E G, E G C and G C E are all C [major](major). Moving the bottom note is called [inverting](inversion) the chord.',
        vi: 'C E G, E G C và G C E đều là C [trưởng](major). Đổi nốt dưới cùng gọi là [đảo hợp âm](inversion).',
      },
      music: 'C4+E4+G4 E4+G4+C5 G4+C5+E5',
      home: 'C',
      tempoMs: 900,
    },
    {
      id: 'play-c-major-with-e-at-the',
      kind: 'play',
      title: { en: 'Play C [major](major) with E at the bottom', vi: 'Chơi C [trưởng](major) với E ở dưới cùng' },
      text: {
        en: 'Play it from the bottom up, one note at a time.',
        vi: 'Chơi từ dưới lên, từng nốt một.',
      },
      want: 'E4 G4 C5',
      isRising: true,
      home: 'C',
      explain: { en: 'First [inversion](inversion). Still C major.', vi: '[Thể đảo](inversion) một. Vẫn là C trưởng.' },
    },
    {
      id: 'inversions-keep-your-hand-still',
      kind: 'learn',
      title: { en: '[Inversions](inversion) keep your hand still', vi: '[Thể đảo](inversion) giúp tay ít phải di chuyển' },
      text: {
        en: 'First C to F with a jump. Then the same two [chords](chord) with F turned over: C stays put and two fingers slide.',
        vi: 'Đầu tiên là C sang F với một cú nhảy. Sau đó vẫn hai [hợp âm](chord) ấy nhưng F được đảo: C đứng yên, hai ngón còn lại chỉ trượt nhẹ.',
      },
      music: 'C4+E4+G4 F4+A4+C5 C4+E4+G4 C4+F4+A4',
      home: 'C',
      tempoMs: 950,
      onGuitar: {
        title: {
          en: '[Inversions](inversion) keep your hand close',
          vi: '[Thể đảo](inversion) giúp tay di chuyển ít hơn',
        },
      },
    },
    {
      id: 'you-see-the-notes-b-d-g',
      kind: 'quiz',
      title: {
        en: 'You see the notes B D G. Which [chord](chord) is it?',
        vi: 'Bạn thấy các nốt B D G. Đó là [hợp âm](chord) nào?',
      },
      text: { en: 'Restack them in skips.', vi: 'Xếp lại thành các quãng 3.' },
      answer: { en: 'G major', vi: 'G trưởng' },
      others: [{ en: 'B minor', vi: 'B thứ' }, { en: 'D major', vi: 'D trưởng' }],
      explain: {
        en: 'Restacked, they are G B D: G [major](major) with B at the bottom.',
        vi: 'Xếp lại thì thành G B D: G [trưởng](major) với B ở dưới cùng.',
      },
    },
    {
      id: 'play-the-chord-c-f-a',
      kind: 'play',
      title: { en: 'Play the [chord](chord) C F A', vi: 'Chơi [hợp âm](chord) C F A' },
      text: { en: 'Then name its [root](root).', vi: 'Rồi gọi tên [nốt gốc](root) của nó.' },
      want: 'C4+F4+A4',
      home: 'F',
      explain: { en: 'Restacked it is F A C, so the root is F.', vi: 'Xếp lại là F A C, nên nốt gốc là F.' },
    },
    {
      id: 'slash-chords-name-the-bottom-note',
      kind: 'learn',
      title: { en: 'C/E means: C [major](major) with E at the bottom', vi: 'C/E nghĩa là: C [trưởng](major) với E ở dưới cùng' },
      text: {
        en: '[Chord](chord) sheets write an [inversion](inversion) with a slash: chord first, lowest note second. Here C, G/B, Am: the bottom walks down C, B, A.',
        vi: 'Bản [hợp âm](chord) ghi [thể đảo](inversion) bằng dấu gạch chéo: hợp âm trước, nốt thấp nhất sau. Ở đây là C, G/B, Am: nốt trầm đi xuống C, B, A.',
      },
      music: 'C4+E4+G4 B3+D4+G4 A3+C4+E4',
      home: 'C',
      tempoMs: 1000,
    },
    {
      id: 'what-does-d-slash-f-sharp-mean',
      kind: 'quiz',
      title: { en: 'What does D/F♯ tell you to play?', vi: 'D/F♯ bảo bạn chơi gì?' },
      answer: { en: 'D major with F♯ at the bottom', vi: 'D trưởng với F♯ ở dưới cùng' },
      others: [
        { en: 'D major, then F♯ major', vi: 'D trưởng, rồi F♯ trưởng' },
        { en: 'F♯ major with D at the bottom', vi: 'F♯ trưởng với D ở dưới cùng' },
      ],
      explain: { en: 'The [chord](chord) comes before the slash, the lowest note after it.', vi: '[Hợp âm](chord) đứng trước dấu gạch, nốt thấp nhất đứng sau.' },
    },
  ],
}
