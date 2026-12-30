import type { Term } from './types'

/** Sheet music and rhythm. */
export const SHEET_TERMS = {
  keySignature: {
    name: { en: 'Key signature', vi: 'Hóa biểu' },
    help: {
      en: 'Sharps or flats at the start of each line of sheet music. They apply to every note with that name.',
      vi: 'Các dấu thăng hoặc giáng ở đầu mỗi dòng nhạc. Chúng áp dụng cho mọi nốt cùng tên.',
    },
  },
  staff: {
    name: { en: 'Staff', vi: 'Khuông nhạc' },
    help: {
      en: 'The five lines that notes are written on. Higher on the staff means a higher sound.',
      vi: 'Năm dòng kẻ để viết nốt nhạc. Nốt càng cao trên khuông thì âm càng cao.',
    },
  },
  trebleClef: {
    name: { en: 'Treble clef', vi: 'Khóa Sol' },
    help: {
      en: 'The sign for higher notes. It curls around the line for G.',
      vi: 'Ký hiệu cho các nốt cao. Nó cuộn quanh dòng của nốt G.',
    },
  },
  bassClef: {
    name: { en: 'Bass clef', vi: 'Khóa Fa' },
    help: {
      en: 'The sign for lower notes. Its two dots sit around the line for F.',
      vi: 'Ký hiệu cho các nốt thấp. Hai dấu chấm nằm hai bên dòng của nốt F.',
    },
  },
  middleC: {
    name: { en: 'Middle C', vi: 'C giữa' },
    help: {
      en: 'The C near the middle of the piano, also written C4.',
      vi: 'Nốt C nằm gần giữa đàn piano, còn viết là C4.',
    },
  },
  ledgerLine: {
    name: { en: 'Ledger line', vi: 'Dòng kẻ phụ' },
    help: {
      en: 'A short extra line for a note that is too high or too low for the staff.',
      vi: 'Dòng kẻ ngắn thêm vào cho nốt quá cao hoặc quá thấp so với khuông.',
    },
  },
  beat: {
    name: { en: 'Beat', vi: 'Phách' },
    help: {
      en: 'The steady pulse you tap your foot to.',
      vi: 'Nhịp đập đều mà chân bạn gõ theo.',
    },
  },
  bar: {
    name: { en: 'Bar', vi: 'Ô nhịp' },
    help: {
      en: 'A small group of beats, closed by a vertical line on the sheet. Often 4 beats.',
      vi: 'Một nhóm phách nhỏ, ngăn bằng vạch dọc trên bản nhạc. Thường có 4 phách.',
    },
  },
  quarterNote: {
    name: { en: 'Quarter note', vi: 'Nốt đen' },
    help: {
      en: 'A filled head with a stem. Usually 1 beat.',
      vi: 'Đầu nốt đặc, có thân nốt. Thường dài 1 phách.',
    },
  },
  halfNote: {
    name: { en: 'Half note', vi: 'Nốt trắng' },
    help: {
      en: 'A hollow head with a stem. As long as two quarter notes.',
      vi: 'Đầu nốt rỗng, có thân nốt. Dài bằng hai nốt đen.',
    },
  },
  eighthNote: {
    name: { en: 'Eighth note', vi: 'Móc đơn' },
    help: {
      en: 'Half as long as a quarter note. It has one flag, or one beam joining it to the next.',
      vi: 'Dài bằng nửa nốt đen. Có một móc, hoặc một gạch nhóm với nốt bên cạnh.',
    },
  },
  sixteenthNote: {
    name: { en: 'Sixteenth note', vi: 'Móc kép' },
    help: {
      en: 'Half as long as an eighth note, so four fit in a beat. It has two flags or beams.',
      vi: 'Dài bằng nửa móc đơn, nên bốn nốt vừa một phách. Có hai móc hoặc hai gạch nhóm.',
    },
  },
  dotted: {
    name: { en: 'Dotted note', vi: 'Nốt chấm dôi' },
    help: {
      en: 'A dot beside a note makes it half as long again.',
      vi: 'Dấu chấm bên cạnh nốt làm nó dài thêm một nửa.',
    },
  },
  rest: {
    name: { en: 'Rest', vi: 'Dấu lặng' },
    help: {
      en: 'A silence with a fixed length. You keep counting but do not play.',
      vi: 'Khoảng im lặng có độ dài cố định. Bạn vẫn đếm nhưng không chơi.',
    },
  },
  triplet: {
    name: { en: 'Triplet', vi: 'Chùm ba' },
    help: {
      en: 'Three even notes in the time of two.',
      vi: 'Ba nốt đều nhau trong khoảng thời gian của hai nốt.',
    },
  },
  syncopation: {
    name: { en: 'Syncopation', vi: 'Đảo phách' },
    help: {
      en: 'Strong notes that start between the main beats.',
      vi: 'Các nốt mạnh bắt đầu ở giữa các phách chính.',
    },
  },
  swing: {
    name: { en: 'Swing', vi: 'Swing' },
    help: {
      en: 'Eighth notes played long-short, long-short instead of evenly.',
      vi: 'Móc đơn chơi dài-ngắn, dài-ngắn thay vì đều nhau.',
    },
  },
  staccato: {
    name: { en: 'Staccato', vi: 'Staccato (ngắt tiếng)' },
    help: {
      en: 'Play the note short and let go at once. A dot above or below the head.',
      vi: 'Chơi nốt thật ngắn rồi nhả ngay. Dấu chấm ở trên hoặc dưới đầu nốt.',
    },
  },
  slur: {
    name: { en: 'Slur', vi: 'Dấu luyến' },
    help: {
      en: 'A curve over different notes: play them smoothly, with no gap.',
      vi: 'Đường cong trên các nốt khác nhau: chơi liền tiếng, không ngắt.',
    },
  },
  tie: {
    name: { en: 'Tie', vi: 'Dấu nối trường độ' },
    help: {
      en: 'A curve between two of the same note: play once and hold for both.',
      vi: 'Đường cong giữa hai nốt giống nhau: chơi một lần và giữ đủ cả hai.',
    },
  },
  pedal: {
    name: { en: 'Pedal', vi: 'Bàn đạp' },
    help: {
      en: 'Here: the right piano pedal. While it is down, notes keep ringing after you let go.',
      vi: 'Ở đây là bàn đạp phải của piano. Khi đạp xuống, nốt vẫn vang sau khi nhả phím.',
    },
  },
} as const satisfies Record<string, Term>
