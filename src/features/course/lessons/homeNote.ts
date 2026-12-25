import type { Lesson } from '../types'

export const homeNote: Lesson = {
  id: 'home',
  title: { en: 'Keys and the home note', vi: 'Giọng và nốt chủ' },
  steps: [
    {
      id: 'one-note-feels-like-home',
      kind: 'learn',
      title: { en: 'One note feels like home', vi: 'Có một nốt nghe như về nhà' },
      text: {
        en: 'Listen: the scale stops one note early, waits, then lands. That landing note is the home note, or tonic. It gives the key its name.',
        vi: 'Nghe thử: gam dừng lại trước nốt cuối, chờ một chút, rồi mới đáp xuống. Nốt đáp xuống đó là nốt chủ (chủ âm). Tên của giọng lấy từ nốt này.',
      },
      music: 'C4 D4 E4 F4 G4 A4 B4 C5',
      home: 'C',
      tempoMs: [320, 320, 320, 320, 320, 320, 1500, 900],
    },
    {
      id: 'does-this-tune-end-at-home',
      kind: 'quiz',
      title: { en: 'Does this tune end at home?', vi: 'Giai điệu này có kết thúc ở nốt chủ không?' },
      text: { en: 'It starts on the home note, C.', vi: 'Nó bắt đầu từ nốt chủ, C.' },
      ear: 'C4 E4 G4 E4 D4 B3',
      answer: { en: 'No, it feels unfinished', vi: 'Không, nghe còn dang dở' },
      others: [{ en: 'Yes, it feels settled', vi: 'Có, nghe đã trọn vẹn' }],
      explain: {
        en: 'It stops on B, a half step below home. Your ear wants the C.',
        vi: 'Nó dừng ở B, thấp hơn nốt chủ nửa cung. Tai bạn đang đợi nốt C.',
      },
    },
    {
      id: 'and-this-one',
      kind: 'quiz',
      title: { en: 'And this one?', vi: 'Còn giai điệu này?' },
      text: { en: 'Home is C again.', vi: 'Nốt chủ vẫn là C.' },
      ear: 'C4 E4 G4 E4 D4 C4',
      answer: { en: 'Yes, it feels settled', vi: 'Có, nghe đã trọn vẹn' },
      others: [{ en: 'No, it feels unfinished', vi: 'Không, nghe còn dang dở' }],
      explain: { en: 'It lands on C, the home note.', vi: 'Nó đáp xuống C, nốt chủ.' },
    },
    {
      id: 'being-in-a-key-means-using-one',
      kind: 'learn',
      title: { en: 'Being “in a key” means using one scale', vi: '“Ở giọng nào” nghĩa là dùng gam đó' },
      text: {
        en: 'A song in G major mostly uses the seven notes of the G major scale, and G feels like home. Other notes can visit, and they stand out when they do.',
        vi: 'Một bài giọng G trưởng chủ yếu dùng bảy nốt của gam G trưởng, và G nghe như nhà. Nốt khác vẫn có thể ghé qua, và khi đó chúng nghe nổi bật hẳn.',
      },
      music: 'G4 A4 B4 C5 D5 E5 F#5 G5',
      home: 'G',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-the-home-note-of-f-major',
      kind: 'play',
      title: { en: 'Play the home note of F major', vi: 'Chơi nốt chủ của giọng F trưởng' },
      text: { en: 'The key tells you its name.', vi: 'Tên giọng đã nói cho bạn biết.' },
      want: 'F4',
      home: 'F',
      explain: { en: 'F is home in F major.', vi: 'F là nốt chủ của giọng F trưởng.' },
    },
  ],
}
