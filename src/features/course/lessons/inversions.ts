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
        en: 'C E G, E G C and G C E are all C major. Moving the bottom note is called inverting the chord.',
        vi: 'C E G, E G C và G C E đều là C trưởng. Đổi nốt dưới cùng gọi là đảo hợp âm.',
      },
      music: 'C4+E4+G4 E4+G4+C5 G4+C5+E5',
      home: 'C',
      tempoMs: 900,
    },
    {
      id: 'play-c-major-with-e-at-the',
      kind: 'play',
      title: { en: 'Play C major with E at the bottom', vi: 'Chơi C trưởng với E ở dưới cùng' },
      text: {
        en: 'Play it from the bottom up, one note at a time.',
        vi: 'Chơi từ dưới lên, từng nốt một.',
      },
      want: 'E4 G4 C5',
      home: 'C',
      explain: { en: 'First inversion. Still C major.', vi: 'Thể đảo một. Vẫn là C trưởng.' },
    },
    {
      id: 'inversions-keep-your-hand-still',
      kind: 'learn',
      title: { en: 'Inversions keep your hand still', vi: 'Thể đảo giúp tay ít phải di chuyển' },
      text: {
        en: 'First C to F with a jump. Then the same two chords with F turned over: C stays put and two fingers slide.',
        vi: 'Đầu tiên là C sang F với một cú nhảy. Sau đó vẫn hai hợp âm ấy nhưng F được đảo: C đứng yên, hai ngón còn lại chỉ trượt nhẹ.',
      },
      music: 'C4+E4+G4 F4+A4+C5 C4+E4+G4 C4+F4+A4',
      home: 'C',
      tempoMs: 950,
      onGuitar: {
        title: {
          en: 'Inversions keep your hand close',
          vi: 'Thể đảo giúp tay di chuyển ít hơn',
        },
      },
    },
    {
      id: 'you-see-the-notes-b-d-g',
      kind: 'quiz',
      title: {
        en: 'You see the notes B D G. Which chord is it?',
        vi: 'Bạn thấy các nốt B D G. Đó là hợp âm nào?',
      },
      text: { en: 'Restack them in skips.', vi: 'Xếp lại thành các quãng 3.' },
      answer: { en: 'G major', vi: 'G trưởng' },
      others: [{ en: 'B minor', vi: 'B thứ' }, { en: 'D major', vi: 'D trưởng' }],
      explain: {
        en: 'Restacked, they are G B D: G major with B at the bottom.',
        vi: 'Xếp lại thì thành G B D: G trưởng với B ở dưới cùng.',
      },
    },
    {
      id: 'play-the-chord-c-f-a',
      kind: 'play',
      title: { en: 'Play the chord C F A', vi: 'Chơi hợp âm C F A' },
      text: { en: 'Then name its root.', vi: 'Rồi gọi tên nốt gốc của nó.' },
      want: 'C4+F4+A4',
      home: 'F',
      explain: { en: 'Restacked it is F A C, so the root is F.', vi: 'Xếp lại là F A C, nên nốt gốc là F.' },
    },
  ],
}
