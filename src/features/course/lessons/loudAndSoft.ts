import type { Lesson } from '../types'

export const loudAndSoft: Lesson = {
  id: 'loud-and-soft',
  title: { en: 'Loud and soft', vi: 'Mạnh và nhẹ' },
  steps: [
    {
      id: 'p-is-soft-f-is-loud',
      kind: 'score',
      title: { en: 'p is soft, f is loud', vi: 'p là nhẹ, f là mạnh' },
      text: {
        en: 'From the Italian piano and forte. A sign counts until the next one. These loudness signs are called dynamics.',
        vi: 'Viết tắt của piano và forte trong tiếng Ý. Mỗi ký hiệu có hiệu lực đến ký hiệu kế tiếp. Chúng được gọi là ký hiệu cường độ.',
      },
      score: { right: 'p C4:2 E4:2 G4:4 | f C4:2 E4:2 G4:4', beatsPerBar: 4 },
    },
    {
      id: 'six-steps-of-loudness',
      kind: 'score',
      title: { en: 'Six steps from very soft to very loud', vi: 'Sáu mức từ rất nhẹ đến rất mạnh' },
      text: {
        en: 'pp, p, mp, mf, f, ff. The m is mezzo, "half": mp is medium soft and mf is medium loud. Doubling a letter makes it stronger.',
        vi: 'pp, p, mp, mf, f, ff. Chữ m là mezzo, "vừa": mp là hơi nhẹ, mf là hơi mạnh. Thêm chữ là thêm mức độ: pp nhẹ hơn p, ff mạnh hơn f.',
      },
      score: { right: 'pp G4:4 p G4:4 | mp G4:4 mf G4:4 | f G4:4 ff G4:4', beatsPerBar: 4 },
    },
    {
      id: 'which-is-softest',
      kind: 'quiz',
      title: { en: 'Which one is the softest?', vi: 'Ký hiệu nào nhẹ nhất?' },
      answer: 'pp',
      others: ['p', 'mp', 'mf'],
      explain: { en: 'Pianissimo, very soft. Two p’s are softer than one.', vi: 'Pianissimo, rất nhẹ. Hai chữ p nhẹ hơn một chữ.' },
    },
    {
      id: 'growing-and-fading',
      kind: 'score',
      title: { en: 'Growing louder, then fading', vi: 'Mạnh dần, rồi nhẹ dần' },
      text: {
        en: 'A long opening wedge, <, or the word cresc. means get louder little by little. A closing wedge, >, or dim. means fade. A tune often grows as it climbs.',
        vi: 'Hình nêm dài mở ra, <, hoặc chữ cresc. nghĩa là mạnh dần. Hình nêm khép lại, >, hoặc dim. nghĩa là nhẹ dần. Giai điệu thường mạnh dần khi đi lên.',
      },
      score: { right: 'p C4:2 D4:2 mp E4:2 F4:2 | mf G4:2 A4:2 f B4:2 C5:2 | mf B4:2 G4:2 mp F4:2 D4:2 | p C4:8', beatsPerBar: 4 },
    },
    {
      id: 'what-does-cresc-mean',
      kind: 'quiz',
      title: { en: 'You see “cresc.” under a line of notes. What do you do?', vi: 'Bạn thấy "cresc." dưới một dòng nốt. Bạn làm gì?' },
      answer: { en: 'Get louder little by little', vi: 'Chơi mạnh dần' },
      others: [
        { en: 'Get faster little by little', vi: 'Chơi nhanh dần' },
        { en: 'Play very loud at once', vi: 'Chơi thật mạnh ngay lập tức' },
      ],
      explain: { en: 'Crescendo is Italian for growing. Speed stays the same.', vi: 'Crescendo tiếng Ý là lớn dần. Tốc độ giữ nguyên.' },
    },
  ],
}
