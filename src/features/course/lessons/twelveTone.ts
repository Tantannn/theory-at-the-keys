import type { Lesson } from '../types'

const ROW = ['C4', 'E4', 'F#4', 'D4', 'G#4', 'B4', 'F4', 'A4', 'C#5', 'A#4', 'G4', 'D#4']

export const twelveTone: Lesson = {
  id: 'twelve-tone',
  title: { en: 'Atonal music and tone rows', vi: 'Nhạc vô điệu tính và chuỗi 12 âm' },
  steps: [
    {
      id: 'no-note-is-special',
      kind: 'learn',
      title: { en: 'A tone row uses all 12 notes once', vi: 'Chuỗi 12 âm sử dụng cả 12 nốt, mỗi nốt một lần' },
      text: {
        en: 'Atonal means without a [home note](homeNote). In the 1920s Schoenberg found a way to organize it: put all 12 notes in an order, and repeat none until all have sounded.',
        vi: 'Vô điệu tính nghĩa là không có [nốt chủ](homeNote). Vào thập niên 1920, Schoenberg phát triển một phương pháp tổ chức âm thanh: sắp xếp cả 12 nốt thành một chuỗi theo thứ tự nhất định, không lặp lại nốt nào trước khi sử dụng đủ cả 12 nốt.',
      },
      music: ROW.join(' '),
      tempoMs: 380,
    },
    {
      id: 'play-it-backwards',
      kind: 'learn',
      title: { en: 'Retrograde: the row backwards', vi: 'Đi lùi: chuỗi chơi từ cuối lên' },
      text: {
        en: 'A composer builds a whole piece from one row and its mirrors: backwards, upside down, and both. Each can start on any of the 12 notes, which gives up to 48 versions.',
        vi: 'Nhà soạn nhạc dựng cả tác phẩm từ một chuỗi và các bản soi gương của nó: đi lùi, lật ngược, và cả hai. Mỗi dạng có thể bắt đầu từ bất kỳ nốt nào trong 12 nốt, nên có tối đa 48 phiên bản.',
      },
      music: ROW.toReversed().join(' '),
      tempoMs: 380,
    },
    {
      id: 'turn-it-upside-down',
      kind: 'play',
      title: { en: 'Inversion: C E G goes up 4, up 3. Play it upside down from C', vi: 'Lật ngược: C E G đi lên 4, lên 3. Chơi bản lật ngược từ C' },
      text: { en: 'Down 4 [half steps](halfStep), then down 3.', vi: 'Xuống 4 [nửa cung](halfStep), rồi xuống 3.' },
      want: 'C5 Ab4 F4',
      explain: {
        en: 'C A♭ F. A [major](major) [chord](chord) upside down is a [minor](minor) chord.',
        vi: 'C A♭ F. [Hợp âm](chord) [trưởng](major) lật ngược thành hợp âm [thứ](minor).',
      },
    },
    {
      id: 'notes-as-numbers',
      kind: 'quiz',
      title: { en: 'Set theory numbers the notes: C = 0, C♯ = 1, D = 2. What is G?', vi: 'Lý thuyết tập hợp đánh số nốt: C = 0, C♯ = 1, D = 2. G là số mấy?' },
      answer: '7',
      others: ['5', '8'],
      explain: {
        en: 'Seven [half steps](halfStep) above C. [Octaves](octave) do not count, so every G is 7. This number is its pitch class.',
        vi: 'Cao hơn C bảy [nửa cung](halfStep). [Quãng 8](octave) không tính, nên mọi nốt G đều là 7. Con số này gọi là lớp cao độ.',
      },
    },
    {
      id: 'same-set-different-place',
      kind: 'quiz',
      title: { en: '{0, 1, 6} is C, C♯, F♯. Which set has the same shape, moved up 2?', vi: '{0, 1, 6} là C, C♯, F♯. Tập nào cùng hình dạng, dời lên 2?' },
      ear: 'C4+C#4+F#4 D4+D#4+G#4',
      answer: '{2, 3, 8}',
      others: ['{2, 4, 8}', '{0, 2, 7}'],
      explain: {
        en: 'Add 2 to each number. Composers use one small set like this to hold a piece together, the way a [key](musicKey) would.',
        vi: 'Cộng 2 vào mỗi số. Nhà soạn nhạc dùng một tập nhỏ như vậy để gắn kết tác phẩm, giống vai trò của một [giọng](musicKey).',
      },
    },
  ],
}
