import type { Lesson } from '../types'

const THUMB = { en: 'The thumb', vi: 'Ngón cái' }

export const handPosition: Lesson = {
  id: 'hand-position',
  title: { en: 'Hands and finger numbers', vi: 'Đặt tay và số ngón' },
  instrument: 'piano',
  steps: [
    {
      id: 'curved-fingers-level-wrist',
      kind: 'learn',
      title: { en: 'Curve your fingers, keep the wrist level', vi: 'Ngón tay cong, cổ tay ngang' },
      text: {
        en: 'Hold your hand as if around a ball. Press with the fingertips and keep the shoulders loose. Sit so your elbows are about as high as the keys. If anything hurts, stop.',
        vi: 'Giữ bàn tay như đang ôm một quả bóng. Bấm bằng đầu ngón, thả lỏng vai. Ngồi sao cho khuỷu tay cao ngang phím đàn. Nếu thấy đau thì dừng lại.',
      },
      picture: { kind: 'handShape' },
      music: 'C4 D4 E4 F4 G4',
      fingers: '1 2 3 4 5',
    },
    {
      id: 'thumb-is-one',
      kind: 'learn',
      title: { en: 'Right hand: the thumb is 1, the little finger is 5', vi: 'Tay phải: ngón cái là 1, ngón út là 5' },
      text: {
        en: 'Sheets print these small numbers beside notes. Put your right thumb on C and rest one finger on each white key. The dots show the finger, not the note. This is called C position.',
        vi: 'Bản nhạc in các số nhỏ này cạnh nốt. Đặt ngón cái tay phải lên C, mỗi ngón nằm trên một phím trắng. Các chấm chỉ số ngón, không phải tên nốt. Đây gọi là thế tay C.',
      },
      music: 'C4 D4 E4 F4 G4 F4 E4 D4 C4',
      fingers: '1 2 3 4 5',
    },
    {
      id: 'left-hand-mirrors',
      kind: 'learn',
      title: { en: 'The left hand is a mirror', vi: 'Tay trái là hình phản chiếu' },
      text: {
        en: 'The thumb is still 1, but now it is on the right. The little finger, 5, takes the low C.',
        vi: 'Ngón cái vẫn là 1, nhưng giờ nằm ở bên phải. Ngón út, số 5, bấm nốt C thấp.',
      },
      music: 'C3 D3 E3 F3 G3 F3 E3 D3 C3',
      fingers: '5 4 3 2 1',
    },
    {
      id: 'which-finger-is-one-left',
      kind: 'quiz',
      title: { en: 'Which finger is number 1 in the left hand?', vi: 'Ở tay trái, ngón số 1 là ngón nào?' },
      answer: THUMB,
      others: [
        { en: 'The little finger', vi: 'Ngón út' },
        { en: 'The index finger', vi: 'Ngón trỏ' },
      ],
      explain: { en: 'The thumb is 1 in both hands.', vi: 'Ngón cái là số 1 ở cả hai tay.' },
    },
    {
      id: 'thumb-under',
      kind: 'learn',
      title: { en: 'Eight notes, five fingers: pass the thumb under', vi: 'Tám nốt, năm ngón: luồn ngón cái' },
      text: {
        en: 'After 3 plays E, the thumb slides under the hand to F and you get five fresh fingers. Going down, 3 crosses over the thumb. Move the thumb early and keep the elbow relaxed.',
        vi: 'Sau khi ngón 3 bấm E, ngón cái luồn dưới bàn tay sang F và bạn lại có đủ năm ngón. Khi đi xuống, ngón 3 vắt qua ngón cái. Đưa ngón cái sang sớm và thả lỏng khuỷu tay.',
      },
      music: 'C4 D4 E4 F4 G4 A4 B4 C5',
      fingers: '1 2 3 1 2 3 4 5',
    },
    {
      id: 'left-hand-crosses-over',
      kind: 'learn',
      title: { en: 'Left hand going up: 3 crosses over the thumb', vi: 'Tay trái đi lên: ngón 3 vắt qua ngón cái' },
      text: {
        en: 'Play 5 4 3 2 1, then cross finger 3 over the thumb to A. [Scales](scale) that start on a black key use other fingers, so check the sheet.',
        vi: 'Chơi 5 4 3 2 1, rồi vắt ngón 3 qua ngón cái sang A. Các [gam](scale) bắt đầu từ phím đen dùng ngón khác, nên hãy xem bản nhạc.',
      },
      music: 'C3 D3 E3 F3 G3 A3 B3 C4',
      fingers: '5 4 3 2 1 3 2 1',
    },
    {
      id: 'which-finger-plays-f',
      kind: 'quiz',
      title: {
        en: 'Right hand, C [scale](scale) going up: which finger plays F?',
        vi: 'Tay phải, [gam](scale) C đi lên: ngón nào bấm F?',
      },
      answer: '1',
      others: ['4', '3'],
      explain: { en: 'C D E use 1 2 3, then the thumb passes under to F.', vi: 'C D E dùng 1 2 3, rồi ngón cái luồn xuống bấm F.' },
    },
    {
      id: 'chord-fingers',
      kind: 'learn',
      title: { en: 'A basic [chord](chord) uses 1, 3 and 5', vi: '[Hợp âm](chord) cơ bản dùng ngón 1, 3 và 5' },
      text: {
        en: 'The hand keeps its shape and drops as one piece, so all three notes start together. In the left hand the same chord is 5, 3, 1 from the bottom.',
        vi: 'Bàn tay giữ nguyên hình dáng và hạ xuống cùng lúc, nên ba nốt vang lên cùng nhau. Ở tay trái, hợp âm này là 5, 3, 1 tính từ nốt thấp.',
      },
      music: 'C4+E4+G4',
      fingers: '1 3 5',
    },
  ],
}
