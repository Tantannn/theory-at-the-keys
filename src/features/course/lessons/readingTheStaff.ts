import type { Lesson } from '../types'

export const readingTheStaff: Lesson = {
  id: 'staff',
  title: { en: 'Reading the staff', vi: 'Đọc khuông nhạc' },
  steps: [
    {
      id: 'every-line-and-space-is-the-next',
      kind: 'learn',
      title: {
        en: 'Every line and space is the next letter',
        vi: 'Mỗi dòng, mỗi khe là một chữ cái kế tiếp',
      },
      text: {
        en: 'Move up one place on the staff and you move up one letter. This is the treble clef, usually your right hand.',
        vi: 'Lên một bậc trên khuông nhạc là lên một chữ cái. Đây là khóa Sol, thường dành cho tay phải.',
      },
      music: 'E4 F4 G4 A4 B4 C5 D5 E5 F5',
      picture: { kind: 'staff', clef: 'treble' },
      onGuitar: {
        text: {
          en: 'Move up one place on the staff and you move up one letter. This is the treble clef, the one guitar music uses. Guitar sounds an octave lower than it is written.',
          vi: 'Lên một bậc trên khuông nhạc là lên một chữ cái. Đây là khóa Sol, khóa dùng cho guitar. Tiếng guitar thấp hơn nốt viết một quãng 8.',
        },
      },
    },
    {
      id: 'learn-landmarks-then-count-from-them',
      kind: 'learn',
      title: { en: 'Learn landmarks, then count from them', vi: 'Nhớ vài nốt mốc, rồi đếm từ đó' },
      text: {
        en: 'The treble clef curls around the line for G. Middle C hangs just below the staff on its own short line.',
        vi: 'Khóa Sol cuộn quanh dòng của nốt G. Nốt C giữa đàn nằm ngay dưới khuông, trên một dòng kẻ phụ ngắn.',
      },
      music: 'C4 G4 C5',
      picture: { kind: 'staff', clef: 'treble' },
    },
    {
      id: 'play-this-note-a4',
      kind: 'play',
      title: { en: 'Play this note', vi: 'Chơi nốt này' },
      text: { en: 'Find the nearest landmark and count.', vi: 'Tìm nốt mốc gần nhất rồi đếm.' },
      want: 'A4',
      picture: { kind: 'staff', clef: 'treble' },
      explain: { en: 'A, one place above the G line.', vi: 'A, cao hơn dòng G một bậc.' },
    },
    {
      id: 'the-bass-clef-has-its-own-landmark',
      kind: 'learn',
      title: { en: 'The bass clef has its own landmark', vi: 'Khóa Fa có nốt mốc riêng' },
      text: {
        en: 'Its two dots sit around the line for F. Middle C hangs just above the staff. This is usually your left hand.',
        vi: 'Hai dấu chấm của nó kẹp lấy dòng của nốt F. Nốt C giữa đàn nằm ngay trên khuông. Khóa này thường dành cho tay trái.',
      },
      music: 'C3 F3 C4',
      picture: { kind: 'staff', clef: 'bass' },
      onGuitar: {
        text: {
          en: 'Its two dots sit around the line for F. Middle C hangs just above the staff. Bass players read it; guitarists rarely need it.',
          vi: 'Hai dấu chấm của nó kẹp lấy dòng của nốt F. Nốt C giữa nằm ngay trên khuông. Người chơi bass đọc khóa này, còn người chơi guitar ít khi cần.',
        },
      },
    },
    {
      id: 'play-this-note-g3',
      kind: 'play',
      title: { en: 'Play this note', vi: 'Chơi nốt này' },
      text: { en: 'Look at the clef first.', vi: 'Nhìn khóa nhạc trước đã.' },
      want: 'G3',
      picture: { kind: 'staff', clef: 'bass' },
      explain: { en: 'G, one place above the F line.', vi: 'G, cao hơn dòng F một bậc.' },
    },
    {
      id: 'a-key-signature-saves-ink',
      kind: 'learn',
      title: { en: 'A key signature saves ink', vi: 'Hóa biểu giúp viết gọn hơn' },
      text: {
        en: 'Sharps or flats at the start apply to the whole piece. One sharp, on the F line, means every F is played as F♯. That is G major.',
        vi: 'Dấu thăng hoặc giáng ở đầu khuông áp dụng cho cả bài. Một dấu thăng ở dòng F nghĩa là mọi nốt F đều chơi thành F♯. Đó là giọng G trưởng.',
      },
      music: 'G4 A4 B4 C5 D5 E5 F#5 G5',
      home: 'G',
      picture: { kind: 'staff', clef: 'treble', signature: 1 },
    },
    {
      id: 'play-this-note-f-5',
      kind: 'play',
      title: { en: 'Play this note', vi: 'Chơi nốt này' },
      text: { en: 'Check the key signature before you press.', vi: 'Xem hóa biểu trước khi bấm.' },
      want: 'F#5',
      picture: { kind: 'staff', clef: 'treble', signature: 1 },
      explain: { en: 'F♯. The signature had already told you.', vi: 'F♯. Hóa biểu đã báo trước cho bạn.' },
      onGuitar: {
        text: {
          en: 'Check the key signature first.',
          vi: 'Xem hóa biểu trước đã.',
        },
      },
    },
  ],
}
