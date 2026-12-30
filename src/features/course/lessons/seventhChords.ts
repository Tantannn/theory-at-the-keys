import type { Lesson } from '../types'

export const seventhChords: Lesson = {
  id: 'sevenths',
  title: { en: 'Seventh chords', vi: 'Hợp âm bảy' },
  steps: [
    {
      id: 'stack-one-more-third',
      kind: 'learn',
      title: { en: 'Stack one more [third](third)', vi: 'Chồng thêm một [quãng 3](third)' },
      text: {
        en: 'A [triad](triad) plus one more skip gives four notes. The new note is a [seventh](seventh) above the [root](root).',
        vi: '[Hợp âm ba](triad) cộng thêm một quãng 3 nữa là thành bốn nốt. Nốt mới cách [nốt gốc](root) một [quãng 7](seventh).',
      },
      music: 'G3 B3 D4 F4 G3+B3+D4+F4',
      home: 'G',
      picture: { kind: 'ruler' },
    },
    {
      id: 'three-seventh-chords-cover-most-songs',
      kind: 'learn',
      title: {
        en: 'Three [seventh chords](seventhChord) cover most songs',
        vi: 'Ba loại [hợp âm bảy](seventhChord) đủ cho hầu hết bài hát',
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
      text: { en: 'G [major](major) (G B D) plus F.', vi: 'G [trưởng](major) (G B D) thêm F.' },
      want: 'G4+B4+D5+F5',
      home: 'G',
      explain: 'G B D F.',
    },
    {
      id: 'v7-pulls-home-even-harder',
      kind: 'learn',
      title: { en: '[V7](romanNumeral) pulls [home](homeNote) even harder', vi: '[V7](romanNumeral) còn hút về [hợp âm chủ](homeNote) mạnh hơn' },
      text: {
        en: 'Inside G7, B slides up to C and F slides down to E. Two [half-step](halfStep) moves and you are home.',
        vi: 'Trong G7, B trượt lên C và F trượt xuống E. Hai bước [nửa cung](halfStep) là bạn về đến hợp âm chủ.',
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
        en: 'D [minor](minor), plus one more [third](third) on top. White keys only.',
        vi: 'D [thứ](minor), thêm một [quãng 3](third) ở trên. Chỉ dùng phím trắng.',
      },
      want: 'D4+F4+A4+C5',
      home: 'D',
      explain: {
        en: 'D F A C. Dm7, G7, C is the famous [ii V I](romanNumeral).',
        vi: 'D F A C. Dm7, G7, C chính là tiến trình [ii V I](romanNumeral) nổi tiếng.',
      },
      onGuitar: {
        text: {
          en: 'D [minor](minor), plus one more [third](third) on top. No [sharps](sharp) or [flats](flat).',
          vi: 'D [thứ](minor), thêm một [quãng 3](third) ở trên. Không có [dấu thăng](sharp) hay [giáng](flat).',
        },
      },
    },
  ],
}
