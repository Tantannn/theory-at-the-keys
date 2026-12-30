import type { Lesson } from '../types'

const SMALL_PARTS = { en: 'Two bars, one hand, slowly', vi: 'Hai ô nhịp, một tay, thật chậm' }
const BURGMULLER = 'Burgmüller, Arabesque'

export const practicePieces: Lesson = {
  id: 'practice-pieces',
  title: { en: 'Pieces to practise', vi: 'Bài nhạc để luyện tập' },
  instrument: 'piano',
  steps: [
    {
      id: 'how-to-start-a-piece',
      kind: 'quiz',
      title: { en: 'What is the best way to start a new piece?', vi: 'Cách tốt nhất để bắt đầu một bài mới là gì?' },
      answer: SMALL_PARTS,
      others: [
        { en: 'Both hands from start to end, every time', vi: 'Hai tay từ đầu đến cuối, lần nào cũng vậy' },
        { en: 'At full speed until it sticks', vi: 'Chơi đúng tốc độ thật đến khi quen' },
      ],
      explain: {
        en: 'Each hand alone, then both slowly, then join it to the next two [bars](bar). The buttons in this lesson play one hand at a time, or slowly.',
        vi: 'Từng tay một, rồi hai tay thật chậm, rồi nối sang hai [ô](bar) kế tiếp. Các nút trong bài này cho phép nghe riêng từng tay hoặc nghe chậm.',
      },
    },
    {
      id: 'ode-to-joy-easy',
      kind: 'score',
      title: { en: '1. Ode to Joy: the hand stays still', vi: '1. Khải hoàn ca: bàn tay đứng yên' },
      text: {
        en: 'Beethoven, simplified. The right hand never leaves C position. The left hand plays one long note per [bar](bar) with 5 and 1.',
        vi: 'Beethoven, bản đơn giản. Tay phải không rời thế tay C. Tay trái chơi mỗi [ô](bar) một nốt dài với ngón 5 và 1.',
      },
      score: {
        right: 'E4:2^3 E4:2 F4:2^4 G4:2^5 | G4:2 F4:2 E4:2 D4:2^2 | C4:2^1 C4:2 D4:2 E4:2 | E4:3^3 D4:1 D4:4',
        left: 'C3:8^5 | G3:8^1 | C3:8^5 | C3:4 G3:4^1',
        beatsPerBar: 4,
      },
      bpm: 88,
    },
    {
      id: 'broken-chords-with-pedal',
      kind: 'score',
      title: { en: '2. Four [chords](chord) with the [pedal](pedal)', vi: '2. Bốn [hợp âm](chord) với [bàn đạp](pedal)' },
      text: {
        en: 'Written for this app: C, Am, F, G. Both hands share a rolling chord. Change the pedal at every bar line.',
        vi: 'Viết riêng cho ứng dụng: C, Am, F, G. Hai tay cùng rải một hợp âm. Thay bàn đạp ở mỗi vạch nhịp.',
      },
      score: {
        right: 'r:2 G4:1 C5:1 E5:4 | r:2 E4:1 A4:1 C5:4 | r:2 F4:1 A4:1 C5:4 | r:2 D4:1 G4:1 B4:4',
        left: 'C3:1^5 G3:1^1 r:6 | A3:1^5 C4:1^3 r:6 | F3:1^5 C4:1^1 r:6 | G3:1^5 B3:1^3 r:6',
        beatsPerBar: 4,
        pedal: '0-8 8-16 16-24 24-32',
      },
      bpm: 76,
    },
    {
      id: 'minuet-in-g',
      kind: 'score',
      title: { en: '3. Minuet in G: two hands, two jobs', vi: '3. Minuet giọng G: hai tay, hai việc' },
      text: {
        en: 'By Petzold, long credited to Bach. The first eight [bars](bar), with a simplified left hand. One [sharp](sharp) in the [signature](keySignature): every F is F♯. No [pedal](pedal) here, keep it light.',
        vi: 'Của Petzold, từng được cho là của Bach. Tám [ô nhịp](bar) đầu, tay trái đã đơn giản hóa. [Hóa biểu](keySignature) có một [dấu thăng](sharp): mọi nốt F là F♯. Không dùng [bàn đạp](pedal), chơi nhẹ nhàng.',
      },
      home: 'G',
      score: {
        right:
          'D5:2^5 G4:1^1 A4:1^2 B4:1^3 C5:1^4 | D5:2^5 G4:2^1 G4:2 | E5:2^3 C5:1^1 D5:1^2 E5:1^3 F#5:1^4 | G5:2^5 G4:2^1 G4:2 | C5:2^4 D5:1^5 C5:1^4 B4:1^3 A4:1^2 | B4:2^3 C5:1^4 B4:1^3 A4:1^2 G4:1^1 | F#4:2^2 G4:1^1 A4:1^2 B4:1^3 G4:1^1 | A4:6^2',
        left: 'G3:4 A3:2 | B3:6 | C4:6 | B3:6 | A3:6 | G3:6 | D4:2 B3:2 G3:2 | D4:2 D3:4',
        beatsPerBar: 3,
        key: 'G',
      },
      bpm: 96,
    },
    {
      id: 'what-to-play-next',
      kind: 'quiz',
      title: { en: 'The Minuet feels easy. What is a good next piece?', vi: 'Minuet đã dễ rồi. Bài tiếp theo nên là gì?' },
      answer: BURGMULLER,
      others: ['Chopin, Winter Wind Étude', 'Rachmaninoff, Concerto No. 3'],
      explain: {
        en: 'From easier to harder: Schumann, Melody (Op. 68 No. 1). Burgmüller, Arabesque (Op. 100 No. 2). Chopin, Prelude in E [minor](minor) (Op. 28 No. 4), for slow [pedal](pedal) work. All are old enough to find as free sheets.',
        vi: 'Từ dễ đến khó: Schumann, Melody (Op. 68 số 1). Burgmüller, Arabesque (Op. 100 số 2). Chopin, Prelude giọng E [thứ](minor) (Op. 28 số 4), để tập [bàn đạp](pedal) chậm. Các bài này đều đã lâu đời nên dễ tìm bản nhạc miễn phí.',
      },
    },
  ],
}
