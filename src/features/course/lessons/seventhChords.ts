import type { Lesson } from '../types'

export const seventhChords: Lesson = {
  id: 'sevenths',
  title: { en: 'Seventh chords', vi: 'Hợp âm bảy' },
  steps: [
    {
      id: 'stack-one-more-third',
      kind: 'learn',
      title: { en: 'Stack one more third', vi: 'Chồng thêm một quãng 3' },
      text: {
        en: 'A triad plus one more skip gives four notes. The new note is a seventh above the root.',
        vi: 'Hợp âm ba cộng thêm một quãng 3 nữa là bốn nốt. Nốt mới cách nốt gốc một quãng 7.',
      },
      music: 'G3 B3 D4 F4 G3+B3+D4+F4',
      home: 'G',
      picture: { kind: 'ruler' },
    },
    {
      id: 'three-seventh-chords-cover-most-songs',
      kind: 'learn',
      title: {
        en: 'Three seventh chords cover most songs',
        vi: 'Ba loại hợp âm bảy đủ cho hầu hết bài hát',
      },
      text: {
        en: 'You will hear Cmaj7, relaxed. Then C7, restless. Then Cm7, mellow.',
        vi: 'Bạn sẽ nghe Cmaj7, thư thái. Rồi C7, bồn chồn. Rồi Cm7, êm dịu.',
      },
      music: 'C4+E4+G4+B4 C4+E4+G4+Bb4 C4+Eb4+G4+Bb4',
      home: 'C',
      tempoMs: 1200,
      onGuitar: {
        music: 'C4+G4+B4+E5+G5 C4+G4+Bb4+E5+G5 C4+G4+Bb4+Eb5+G5',
      },
    },
    {
      id: 'build-g7',
      kind: 'play',
      title: { en: 'Build G7', vi: 'Dựng hợp âm G7' },
      text: { en: 'G major (G B D) plus F.', vi: 'G trưởng (G B D) thêm F.' },
      want: 'G4+B4+D5+F5',
      home: 'G',
      explain: 'G B D F.',
    },
    {
      id: 'v7-pulls-home-even-harder',
      kind: 'learn',
      title: { en: 'V7 pulls home even harder', vi: 'V7 còn hút về nhà mạnh hơn' },
      text: {
        en: 'Inside G7, B slides up to C and F slides down to E. Two half-step moves and you are home.',
        vi: 'Trong G7, B trượt lên C và F trượt xuống E. Hai bước nửa cung là bạn về đến nhà.',
      },
      music: 'G3+B3+D4+F4 G3+C4+E4',
      home: 'C',
      tempoMs: 1300,
    },
    {
      id: 'relaxed-or-restless',
      kind: 'quiz',
      title: { en: 'Relaxed or restless?', vi: 'Thư thái hay bồn chồn?' },
      ear: 'D4+F#4+A4+C5',
      answer: { en: 'Restless: a V7 kind of chord', vi: 'Bồn chồn: kiểu hợp âm V7' },
      others: [{ en: 'Relaxed: a major seventh', vi: 'Thư thái: hợp âm trưởng bảy' }],
      explain: { en: 'That was D7. It wants to go to G.', vi: 'Đó là D7. Nó muốn đi về G.' },
    },
    {
      id: 'build-dm7',
      kind: 'play',
      title: { en: 'Build Dm7', vi: 'Dựng hợp âm Dm7' },
      text: {
        en: 'D minor, plus one more third on top. White keys only.',
        vi: 'D thứ, thêm một quãng 3 ở trên. Chỉ dùng phím trắng.',
      },
      want: 'D4+F4+A4+C5',
      home: 'D',
      explain: {
        en: 'D F A C. Dm7, G7, C is the famous ii V I.',
        vi: 'D F A C. Dm7, G7, C chính là vòng ii V I nổi tiếng.',
      },
      onGuitar: {
        text: {
          en: 'D minor, plus one more third on top. No sharps or flats.',
          vi: 'D thứ, thêm một quãng 3 ở trên. Không có dấu thăng hay giáng.',
        },
      },
    },
  ],
}
