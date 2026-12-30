import type { Lesson } from '../types'

const CLEAN_FIRST = { en: 'When it is clean several times in a row', vi: 'Khi đã chơi sạch vài lần liên tiếp' }
const STOP_AND_REST = { en: 'Stop, rest and loosen up', vi: 'Dừng, nghỉ và thả lỏng' }

export const technique: Lesson = {
  id: 'technique',
  title: { en: 'Technique: daily exercises', vi: 'Kỹ thuật: bài tập hằng ngày' },
  instrument: 'piano',
  steps: [
    {
      id: 'legato-passes-the-weight',
      kind: 'score',
      title: { en: 'Legato: pass the weight from finger to finger', vi: 'Legato (liền tiếng): chuyển trọng lượng từ ngón này sang ngón kia' },
      text: {
        en: 'Let the arm rest on one finger, then hand that weight to the next, like walking. Lift the old key only as the new one goes down. The numbers are fingers.',
        vi: 'Để cánh tay tựa lên một ngón tay, sau đó chuyển trọng lượng sang ngón kế tiếp, giống như khi bước đi. Chỉ nhấc ngón tay khỏi phím cũ khi phím mới đã được nhấn xuống. Các con số cho biết dùng ngón nào.',
      },
      score: { right: '(C4:2^1 D4:2^2 E4:2^3 F4:2^4 | G4:2^5 F4:2^4 E4:2^3 D4:2^2 | C4:8^1)', beatsPerBar: 4 },
    },
    {
      id: 'scale-up-and-down',
      kind: 'score',
      title: { en: '[Scales](scale): smooth over the thumb', vi: 'Chạy [gam](scale): qua ngón cái thật êm' },
      text: {
        en: 'Nobody should hear where the thumb passes under. Start slowly, one hand at a time, every note the same loudness.',
        vi: 'Đừng để người nghe nhận ra chỗ luồn ngón cái. Bắt đầu chậm, tập từng tay, giữ lực đều ở mọi nốt.',
      },
      score: {
        right: 'C4:1^1 D4:1^2 E4:1^3 F4:1^1 G4:1^2 A4:1^3 B4:1^4 C5:1^5 | B4:1^4 A4:1^3 G4:1^2 F4:1^1 E4:1^3 D4:1^2 C4:2^1',
        beatsPerBar: 4,
      },
    },
    {
      id: 'arpeggio',
      kind: 'score',
      title: { en: 'Arpeggios: a [chord](chord), one note at a time', vi: 'Arpeggio (hợp âm rải): [hợp âm](chord) chơi từng nốt' },
      text: {
        en: 'The jumps are wider than in a [scale](scale), so let the whole arm travel sideways with the hand instead of stretching.',
        vi: 'Khoảng cách rộng hơn chạy [gam](scale), nên hãy để cả cánh tay đi ngang theo bàn tay thay vì cố vươn ngón.',
      },
      score: {
        right: 'C4:1^1 E4:1^2 G4:1^3 C5:1^1 E5:1^2 G5:1^3 E5:1^2 C5:1^1 | G4:1^3 E4:1^2 C4:2^1 r:4',
        beatsPerBar: 4,
      },
    },
    {
      id: 'alberti-bass',
      kind: 'score',
      title: { en: 'Alberti [bass](bass): low, high, middle, high', vi: '[Bass](bass) Alberti: thấp, cao, giữa, cao' },
      text: {
        en: 'A left-hand pattern Mozart used all the time. Rock the wrist gently, and keep it quieter than the tune. Try the left hand alone first.',
        vi: 'Mẫu tay trái mà Mozart dùng rất nhiều. Lắc nhẹ cổ tay, và chơi nhẹ hơn giai điệu. Thử riêng tay trái trước.',
      },
      score: {
        right: 'G4:4 E4:4 | F4:4 D4:4 | E4:8',
        left: 'C3:1^5 G3:1^1 E3:1^3 G3:1^1 C3:1 G3:1 E3:1 G3:1 | D3:1^4 G3:1^1 F3:1^2 G3:1^1 D3:1 G3:1 F3:1 G3:1 | C3:1^5 G3:1^1 E3:1^3 G3:1^1 C3:4',
        beatsPerBar: 4,
      },
    },
    {
      id: 'when-to-go-faster',
      kind: 'quiz',
      title: { en: 'When should you turn the metronome up?', vi: 'Khi nào nên tăng tốc máy đếm nhịp?' },
      answer: CLEAN_FIRST,
      others: [
        { en: 'Every day, clean or not', vi: 'Mỗi ngày, dù sạch hay chưa' },
        { en: 'At once: slow practice is wasted', vi: 'Ngay lập tức: tập chậm là phí thời gian' },
      ],
      explain: {
        en: 'Your hands learn whatever you repeat, mistakes too. Then go up in small steps, about 4 clicks a minute.',
        vi: 'Tay bạn học thuộc mọi thứ bạn lặp lại, kể cả lỗi sai. Sau đó tăng từng chút một, khoảng 4 phách mỗi phút.',
      },
    },
    {
      id: 'forearm-hurts',
      kind: 'quiz',
      title: { en: 'Your forearm starts to hurt. What now?', vi: 'Cẳng tay bắt đầu đau. Làm gì đây?' },
      answer: STOP_AND_REST,
      others: [
        { en: 'Push through to build strength', vi: 'Cố tiếp để tay khỏe lên' },
        { en: 'Press harder', vi: 'Bấm mạnh hơn' },
      ],
      explain: {
        en: 'Pain means tension, not progress. Come back slower and softer. If it keeps returning, ask a teacher or a doctor.',
        vi: 'Đau là do căng cứng, không phải tiến bộ. Tập lại chậm và nhẹ hơn. Nếu cứ tái diễn, hãy hỏi giáo viên hoặc bác sĩ.',
      },
    },
  ],
}
