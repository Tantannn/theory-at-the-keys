import type { Lesson } from '../types'

const TUNE = 'C4 D4 E4 G4 E4 D4 C4 D4'

export const syncopation: Lesson = {
  id: 'syncopation',
  title: { en: 'Syncopation and swing', vi: 'Đảo phách và swing' },
  steps: [
    {
      id: 'play-between-the-beats',
      kind: 'rhythm',
      title: { en: '[Syncopation](syncopation): notes that start between the [beats](beat)', vi: '[Đảo phách](syncopation): nốt bắt đầu giữa các [phách](beat)' },
      text: {
        en: 'The clicks stay steady, but the notes start on the "and" and hold over the next beat. That push makes people move.',
        vi: 'Tiếng gõ vẫn đều, nhưng nốt bắt đầu ở tiếng "và" rồi ngân qua phách kế. Lực đẩy đó khiến người ta muốn nhún nhảy.',
      },
      rhythm: '2 2 2 2 | 1 2 2 2 1',
      beatsPerBar: 4,
      bpm: 80,
    },
    {
      id: 'tap-off-the-beat',
      kind: 'tap',
      title: { en: 'Tap off the [beat](beat)', vi: 'Gõ lệch [phách](beat)' },
      text: { en: 'Say "1 and 2 and". After the first tap, every tap falls on an "and".', vi: 'Đếm "1 và 2 và". Sau lần gõ đầu, mọi lần gõ đều rơi vào tiếng "và".' },
      rhythm: '1 2 2 3 | 1 2 2 3',
      beatsPerBar: 4,
      bpm: 66,
      explain: { en: 'You kept the beat inside while playing around it.', vi: 'Bạn giữ phách trong đầu trong khi chơi lệch quanh nó.' },
    },
    {
      id: 'the-tresillo',
      kind: 'rhythm',
      title: { en: '3 + 3 + 2: the rhythm behind half of pop', vi: '3 + 3 + 2: tiết tấu của một nửa số bài pop' },
      text: {
        en: 'Eight [eighth notes](eighthNote), grouped 3, 3 and 2 instead of 4 and 4. It is called the tresillo and came from Cuba. Reggaeton, salsa and many pop hits stand on it.',
        vi: 'Tám [móc đơn](eighthNote), chia thành 3, 3 và 2 thay vì 4 và 4. Tiết tấu này tên là tresillo, đến từ Cuba. Reggaeton, salsa và rất nhiều bài pop dựa trên nó.',
      },
      rhythm: '3 3 2 | 3 3 2',
      beatsPerBar: 4,
      bpm: 92,
    },
    {
      id: 'tap-the-tresillo',
      kind: 'tap',
      title: { en: 'Tap the tresillo', vi: 'Gõ tresillo' },
      text: { en: 'On 1, on the "and" of 2, on 4.', vi: 'Ở phách 1, ở tiếng "và" của phách 2, ở phách 4.' },
      rhythm: '3 3 2 | 3 3 2',
      beatsPerBar: 4,
      bpm: 76,
      explain: { en: 'Long, long, short: 3 + 3 + 2 = 8.', vi: 'Dài, dài, ngắn: 3 + 3 + 2 = 8.' },
    },
    {
      id: 'straight-eighths',
      kind: 'learn',
      title: { en: 'Straight: both halves of the [beat](beat) are equal', vi: 'Straight: hai nửa [phách](beat) bằng nhau' },
      text: { en: 'Pop, rock and classical music mostly play [eighth notes](eighthNote) evenly. Remember this tune for the next step.', vi: 'Nhạc pop, rock và cổ điển hầu hết chơi [móc đơn](eighthNote) đều nhau. Nhớ giai điệu này cho bước sau.' },
      music: TUNE,
      home: 'C',
      tempoMs: 300,
    },
    {
      id: 'swing-eighths',
      kind: 'learn',
      title: { en: '[Swing](swing): the first half is longer', vi: '[Swing](swing): nửa đầu dài hơn' },
      text: {
        en: 'Same notes, same speed, but long-short, long-short, about two thirds and one third. Jazz sheets show plain [eighths](eighthNote) and write “Swing” at the top.',
        vi: 'Cùng nốt, cùng tốc độ, nhưng dài-ngắn, dài-ngắn, khoảng hai phần ba và một phần ba. Bản nhạc jazz vẫn viết [móc đơn](eighthNote) thường và ghi "Swing" ở đầu.',
      },
      music: TUNE,
      home: 'C',
      tempoMs: [400, 200, 400, 200, 400, 200, 400, 200],
    },
    {
      id: 'where-does-syncopation-fall',
      kind: 'quiz',
      title: { en: 'What makes a rhythm syncopated?', vi: 'Điều gì làm nên đảo phách?' },
      answer: { en: 'Strong notes fall between the main beats', vi: 'Các nốt mạnh rơi vào giữa các phách chính' },
      others: [
        { en: 'The music gets faster', vi: 'Nhạc nhanh dần lên' },
        { en: 'Every beat has two notes', vi: 'Mỗi phách có hai nốt' },
      ],
      explain: { en: 'The [beat](beat) itself never moves. The notes push against it.', vi: '[Phách](beat) không hề xê dịch. Chính các nốt mới lệch khỏi phách.' },
    },
  ],
}
