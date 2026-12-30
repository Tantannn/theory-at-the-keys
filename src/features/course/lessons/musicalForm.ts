import type { Lesson } from '../types'

const QUESTION = 'E4:2 E4:2 F4:2 G4:2 | G4:2 F4:2 E4:2 D4:2 | C4:2 C4:2 D4:2 E4:2 | E4:3 D4:1 D4:4'
const ANSWER = 'E4:2 E4:2 F4:2 G4:2 | G4:2 F4:2 E4:2 D4:2 | C4:2 C4:2 D4:2 E4:2 | D4:3 C4:1 C4:4'
const RONDO = { en: 'Rondo', vi: 'Rondo' }

export const musicalForm: Lesson = {
  id: 'musical-form',
  title: { en: 'How pieces are built', vi: 'Một tác phẩm được xây dựng thế nào' },
  steps: [
    {
      id: 'question-and-answer',
      kind: 'score',
      title: { en: 'A period: question, then answer', vi: 'Cặp câu nhạc: câu hỏi rồi câu trả lời' },
      text: {
        en: 'A phrase is a musical sentence, often four [bars](bar). The first one here stops on D, unfinished. The second starts the same but ends at [home](homeNote) on C.',
        vi: 'Một câu nhạc giống như một câu nói, thường dài bốn [ô nhịp](bar). Câu đầu kết thúc ở nốt D, tạo cảm giác chưa hoàn chỉnh. Câu tiếp theo mở đầu giống hệt, nhưng kết thúc ở [nốt chủ](homeNote) C.',
      },
      score: { right: `${QUESTION} | ${ANSWER}`, beatsPerBar: 4 },
      bpm: 120,
    },
    {
      id: 'question-or-answer',
      kind: 'quiz',
      title: { en: 'Is this the question or the answer?', vi: 'Đây là câu hỏi hay câu trả lời?' },
      ear: 'G4 F4 E4 D4 C4 E4 D4',
      answer: { en: 'The question: it stops away from home', vi: 'Câu hỏi: nó dừng khi chưa về nốt chủ' },
      others: [{ en: 'The answer: it ends at home', vi: 'Câu trả lời: nó kết ở nốt chủ' }],
      explain: { en: 'The last note is D. It still wants C.', vi: 'Nốt cuối là D. Nó vẫn muốn về C.' },
    },
    {
      id: 'the-sentence',
      kind: 'score',
      title: { en: 'A sentence: say it, say it again, run on', vi: 'Cấu trúc câu nhạc: trình bày, lặp lại, rồi phát triển tiếp' },
      text: { en: 'A short idea, the same idea a little higher, then twice as long to reach the end. Beethoven built many openings this way: 1 + 1 + 2.', vi: 'Một ý nhạc ngắn được trình bày, sau đó lặp lại ở cao độ cao hơn một chút, rồi tiếp nối bằng một đoạn dài gấp đôi để dẫn đến chỗ kết. Beethoven mở đầu nhiều tác phẩm theo cấu trúc này: 1 + 1 + 2.' },
      score: { right: 'C4:2 E4:2 G4:4 | D4:2 F4:2 A4:4 | B4:2 A4:2 G4:2 F4:2 | E4:2 D4:2 C4:4', beatsPerBar: 4 },
      bpm: 108,
    },
    {
      id: 'a-b-a',
      kind: 'score',
      title: { en: 'Ternary form: A B A', vi: 'Hình thức ba đoạn: A B A' },
      text: {
        en: 'Twinkle, Twinkle: a tune, something different, then the tune again. Letters name the parts. Only two parts, A B, is binary form.',
        vi: 'Twinkle, Twinkle: một giai điệu, một đoạn khác, rồi giai điệu đầu quay lại. Người ta gọi tên các đoạn bằng chữ cái. Nếu chỉ có hai đoạn, A B, thì là hình thức hai đoạn.',
      },
      score: {
        right:
          'C4:2 C4:2 G4:2 G4:2 | A4:2 A4:2 G4:4 | F4:2 F4:2 E4:2 E4:2 | D4:2 D4:2 C4:4 | G4:2 G4:2 F4:2 F4:2 | E4:2 E4:2 D4:4 | G4:2 G4:2 F4:2 F4:2 | E4:2 E4:2 D4:4 | C4:2 C4:2 G4:2 G4:2 | A4:2 A4:2 G4:4 | F4:2 F4:2 E4:2 E4:2 | D4:2 D4:2 C4:4',
        beatsPerBar: 4,
      },
      bpm: 132,
    },
    {
      id: 'name-a-b-a-c-a',
      kind: 'quiz',
      title: { en: 'The main tune keeps coming back: A B A C A. What is this form called?', vi: 'Giai điệu chính cứ quay lại: A B A C A. Hình thức này tên là gì?' },
      answer: RONDO,
      others: [
        { en: 'Binary', vi: 'Hai đoạn' },
        { en: 'Ternary', vi: 'Ba đoạn' },
      ],
      explain: { en: 'Für Elise is one: its famous tune returns after each new part.', vi: 'Für Elise là một ví dụ: giai điệu nổi tiếng của nó quay lại sau mỗi đoạn mới.' },
    },
    {
      id: 'sonata-form',
      kind: 'quiz',
      title: { en: 'Sonata form shows two themes, plays with them, then brings them back. Where is the most key-changing?', vi: 'Hình thức sonata giới thiệu hai chủ đề, biến đổi chúng, rồi đưa chúng trở lại. Phần nào chuyển giọng nhiều nhất?' },
      answer: { en: 'The development, in the middle', vi: 'Phần phát triển, ở giữa' },
      others: [
        { en: 'The exposition, at the start', vi: 'Phần trình bày, ở đầu' },
        { en: 'The recapitulation, at the end', vi: 'Phần tái hiện, ở cuối' },
      ],
      explain: {
        en: 'The exposition moves from the home [key](musicKey) to a second one. The development wanders. The recapitulation plays both themes at home.',
        vi: 'Phần trình bày đi từ [giọng](musicKey) chủ sang giọng thứ hai. Phần phát triển chuyển qua nhiều giọng khác nhau. Phần tái hiện chơi cả hai chủ đề ở giọng chủ.',
      },
    },
    {
      id: 'pop-song-form',
      kind: 'quiz',
      title: { en: 'Verse, chorus, verse, chorus, ?, chorus. What usually fills the gap in a pop song?', vi: 'Verse, chorus, verse, chorus, ?, chorus. Chỗ trống trong bài pop thường là gì?' },
      answer: { en: 'A bridge', vi: 'Bridge (đoạn chuyển tiếp)' },
      others: [
        { en: 'An intro', vi: 'Intro (phần mở đầu)' },
        { en: 'A third verse', vi: 'Verse thứ ba' },
      ],
      explain: { en: 'The bridge brings new [chords](chord) once, so the last chorus feels fresh. Older songs often use A A B A.', vi: 'Bridge đưa [hợp âm](chord) mới vào một lần, để điệp khúc cuối nghe tươi mới. Các bài cũ hơn thường dùng A A B A.' },
    },
  ],
}
