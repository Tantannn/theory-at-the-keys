import type { Lesson } from '../types'

export const triads: Lesson = {
  id: 'triads',
  title: { en: 'Major and minor chords', vi: 'Hợp âm trưởng và thứ' },
  steps: [
    {
      id: 'play-a-note-skip-a-letter-repeat',
      kind: 'learn',
      title: { en: 'Play a note, skip a letter, repeat', vi: 'Chơi một nốt, bỏ một chữ cái, rồi lặp lại' },
      text: {
        en: 'Three notes stacked this way make a triad. Its bottom note, the root, names the chord. C, skip D, E, skip F, G.',
        vi: 'Ba nốt chồng như vậy tạo thành hợp âm ba. Nốt dưới cùng, gọi là nốt gốc, đặt tên cho hợp âm. C, bỏ D, E, bỏ F, G.',
      },
      music: 'C4 E4 G4 C4+E4+G4',
      home: 'C',
      picture: { kind: 'ruler' },
    },
    {
      id: 'major-is-4-half-steps-then-3',
      kind: 'learn',
      title: { en: 'Major is 4 half steps, then 3', vi: 'Trưởng là 4 nửa cung, rồi 3' },
      text: {
        en: 'C to E is 4. E to G is 3. That recipe works from any key on the piano.',
        vi: 'C đến E là 4. E đến G là 3. Công thức này đúng từ bất kỳ phím nào trên đàn.',
      },
      music: 'C4+E4+G4 F4+A4+C5 G4+B4+D5',
      onGuitar: {
        text: {
          en: 'C to E is 4. E to G is 3. That recipe works from any fret on the neck.',
          vi: 'C đến E là 4. E đến G là 3. Công thức này đúng từ bất kỳ phím nào trên cần đàn.',
        },
      },
    },
    {
      id: 'minor-swaps-them-3-then-4',
      kind: 'learn',
      title: { en: 'Minor swaps them: 3, then 4', vi: 'Thứ thì đổi chỗ: 3, rồi 4' },
      text: {
        en: 'Only the middle note moves, down one half step. The outer fifth stays.',
        vi: 'Chỉ nốt giữa di chuyển, xuống nửa cung. Quãng 5 bên ngoài giữ nguyên.',
      },
      music: 'C4+E4+G4 C4+Eb4+G4',
      home: 'C',
    },
    {
      id: 'build-f-major',
      kind: 'play',
      title: { en: 'Build F major', vi: 'Dựng hợp âm F trưởng' },
      text: {
        en: 'From F: 4 half steps, then 3. Play the notes together or one at a time.',
        vi: 'Từ F: 4 nửa cung, rồi 3. Chơi cùng lúc hoặc từng nốt đều được.',
      },
      want: 'F4+A4+C5',
      home: 'F',
      explain: 'F A C.',
    },
    {
      id: 'build-e-minor',
      kind: 'play',
      title: { en: 'Build E minor', vi: 'Dựng hợp âm E thứ' },
      text: { en: 'From E: 3 half steps, then 4.', vi: 'Từ E: 3 nửa cung, rồi 4.' },
      want: 'E4+G4+B4',
      home: 'E',
      explain: 'E G B.',
    },
    {
      id: 'major-or-minor',
      kind: 'quiz',
      title: { en: 'Major or minor?', vi: 'Trưởng hay thứ?' },
      ear: 'A3+C4+E4',
      answer: { en: 'Minor', vi: 'Thứ' },
      others: [{ en: 'Major', vi: 'Trưởng' }],
      explain: {
        en: 'That was A minor: A C E. A to C is 3 half steps.',
        vi: 'Đó là A thứ: A C E. A đến C là 3 nửa cung.',
      },
    },
  ],
}
