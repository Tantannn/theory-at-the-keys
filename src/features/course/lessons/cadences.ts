import type { Lesson } from '../types'

const AUTHENTIC = { en: 'V to I: a full stop', vi: 'V về I: dấu chấm hết' }
const PLAGAL = { en: 'IV to I: a soft “amen”', vi: 'IV về I: một tiếng "amen" nhẹ' }
const HALF = { en: 'Stops on V: a comma', vi: 'Dừng ở V: dấu phẩy' }
const DECEPTIVE = { en: 'V to vi: a surprise', vi: 'V sang vi: bất ngờ' }

export const cadences: Lesson = {
  id: 'cadences',
  title: { en: 'Chord jobs and cadences', vi: 'Chức năng hợp âm và các kiểu kết câu' },
  steps: [
    {
      id: 'three-jobs',
      kind: 'learn',
      title: { en: 'Every [chord](chord) has one of three jobs', vi: 'Mỗi [hợp âm](chord) đảm nhận một trong ba vai trò' },
      text: {
        en: '[Tonic](homeNote) is home: [I](romanNumeral), and often vi or iii. Predominant leaves home: IV, ii. [Dominant](dominant) wants to return: V, vii°. Most music goes round in that order.',
        vi: 'Hợp âm [chủ](homeNote) là điểm tựa: [I](romanNumeral), và thường cả vi, iii. Hợp âm hạ [át](dominant) rời khỏi điểm tựa: IV, ii. Hợp âm át muốn quay về: V, vii°. Phần lớn âm nhạc đi vòng theo thứ tự đó.',
      },
      music: 'C4+E4+G4 D4+F4+A4 G3+B3+D4 C4+E4+G4',
      home: 'C',
      tempoMs: 1000,
    },
    {
      id: 'swap-chords-with-the-same-job',
      kind: 'quiz',
      title: { en: 'You want to replace [IV](romanNumeral) with a [chord](chord) that has the same job. Which one?', vi: 'Bạn muốn thay [IV](romanNumeral) bằng [hợp âm](chord) cùng vai trò. Chọn hợp âm nào?' },
      answer: 'ii',
      others: ['V', 'I'],
      explain: { en: 'F A C and D F A share two notes, and both lead to V.', vi: 'F A C và D F A có chung hai nốt, và đều dẫn đến V.' },
    },
    {
      id: 'authentic-and-plagal',
      kind: 'learn',
      title: { en: 'Two ways to arrive', vi: 'Hai cách về hợp âm chủ' },
      text: {
        en: 'A [cadence](cadence) is how a phrase ends. [V](romanNumeral) to I is the authentic cadence, the strongest ending. IV to I is the plagal cadence, the gentle “amen” of hymns.',
        vi: '[Kết câu hòa âm](cadence) (cadence) là cách một câu nhạc khép lại. [V](romanNumeral) về I là kết trọn, cách kết mạnh nhất. IV về I là kết biến cách, tiếng "amen" nhẹ nhàng của thánh ca.',
      },
      music: 'G3+B3+D4 C4+E4+G4 F4+A4+C5 C4+E4+G4',
      home: 'C',
      tempoMs: 1100,
    },
    {
      id: 'half-and-deceptive',
      kind: 'learn',
      title: { en: 'Two ways to keep the listener waiting', vi: 'Hai cách bắt người nghe chờ' },
      text: {
        en: 'First C F G: stopping on [V](romanNumeral) is a half [cadence](cadence), like a comma. Then G to Am: V promises [home](homeNote) but goes to vi. That is a deceptive cadence.',
        vi: 'Đầu tiên C F G: dừng ở [V](romanNumeral) là [kết nửa](cadence), giống dấu phẩy. Sau đó G sang Am: V hứa hẹn về [hợp âm chủ](homeNote) nhưng lại sang vi. Đó là kết tránh, hay kết bất ngờ.',
      },
      music: 'C4+E4+G4 F4+A4+C5 G3+B3+D4 G3+B3+D4 A3+C4+E4',
      home: 'C',
      tempoMs: 1100,
    },
    {
      id: 'hear-the-ending-1',
      kind: 'quiz',
      title: { en: 'How does this end?', vi: 'Đoạn này kết thế nào?' },
      ear: 'C4+E4+G4 F4+A4+C5 G3+B3+D4 A3+C4+E4',
      answer: DECEPTIVE,
      others: [AUTHENTIC, HALF],
      explain: { en: 'G went to Am where you expected C.', vi: 'G đi sang Am trong khi bạn chờ C.' },
    },
    {
      id: 'hear-the-ending-2',
      kind: 'quiz',
      title: { en: 'And this one?', vi: 'Còn đoạn này?' },
      ear: 'C4+E4+G4 A3+C4+E4 F4+A4+C5 C4+E4+G4',
      answer: PLAGAL,
      others: [HALF, DECEPTIVE],
      explain: { en: 'F to C: [home](homeNote), without the push of [V](romanNumeral).', vi: 'F về C: về [hợp âm chủ](homeNote) mà không cần lực đẩy của [V](romanNumeral).' },
    },
    {
      id: 'play-the-chord-that-finishes-it',
      kind: 'play',
      title: { en: 'In G [major](major) you are on D. Play the [chord](chord) that finishes the song', vi: 'Ở giọng G [trưởng](major), bạn đang ở D. Chơi [hợp âm](chord) kết thúc bài' },
      text: { en: 'D is [V](romanNumeral). Go [home](homeNote).', vi: 'D là [V](romanNumeral). Hãy về [hợp âm chủ](homeNote).' },
      want: 'G3+B3+D4',
      home: 'G',
      explain: { en: 'D to G is V to I, an authentic [cadence](cadence).', vi: 'D về G là V về I, [kết trọn](cadence).' },
    },
  ],
}
