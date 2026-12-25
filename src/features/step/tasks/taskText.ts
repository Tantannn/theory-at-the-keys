import { textIn, type Text } from '@/core/i18n/text'

export const TASK_TEXT = {
  hearIt: { en: 'Hear it', vi: 'Nghe thử' },
  start: { en: 'Start', vi: 'Bắt đầu' },
  stop: { en: 'Stop', vi: 'Dừng' },
  slow: { en: 'Slow', vi: 'Chậm' },
  hands: { en: 'Which hand', vi: 'Tay nào' },
  tapPad: { en: 'Tap here, press space, or play any note', vi: 'Chạm vào đây, nhấn phím cách, hoặc chơi nốt bất kỳ' },
  countIn: { en: 'Get ready…', vi: 'Chuẩn bị…' },
  tapNow: { en: 'Tap!', vi: 'Gõ!' },
  movingBar: { en: 'Moving bar', vi: 'Thanh chạy' },
  slowDown: { en: 'A slower speed helps: press −.', vi: 'Giảm tốc độ sẽ dễ hơn: bấm −.' },
  timingNumbers: {
    en: 'Dots show where you pressed; a hollow dot is an extra press. Numbers are thousandths of a second: − early, + late, ✗ missed. Up to 100 counts as on time.',
    vi: 'Chấm tròn là lúc bạn gõ; chấm rỗng là lần gõ thừa. Số là phần nghìn giây: − là sớm, + là trễ, ✗ là bỏ lỡ. Lệch tối đa 100 vẫn tính là đúng nhịp.',
  },
  tryIt: { en: 'Then try it yourself below.', vi: 'Rồi tự chơi thử bên dưới.' },
  showNotes: { en: 'Show me the notes', vi: 'Chỉ cho tôi các nốt' },
  showNextNote: { en: 'Show me the next note', vi: 'Chỉ cho tôi nốt tiếp theo' },
  goHigher: { en: 'Right name, but it must be higher than the last note.', vi: 'Đúng tên nốt, nhưng phải cao hơn nốt trước.' },
  right: { en: 'Right.', vi: 'Đúng rồi.' },
  tryAnother: { en: 'Not that one. Try another.', vi: 'Chưa đúng. Thử đáp án khác nhé.' },
  notThatOne: { en: 'Not that one.', vi: 'Chưa đúng.' },
  listenAgain: { en: 'Not that one. Listen again.', vi: 'Chưa đúng. Nghe lại nhé.' },
} as const satisfies Record<string, Text>

export const HAND_NAMES = {
  both: { en: 'Both hands', vi: 'Hai tay' },
  right: { en: 'Right', vi: 'Tay phải' },
  left: { en: 'Left', vi: 'Tay trái' },
} as const satisfies Record<string, Text>

export const wrongNoteText = (note: string, why?: Text): Text => ({
  en: `That was ${note}. ${why ? textIn('en', why) : 'Try again.'}`,
  vi: `Đó là ${note}. ${why ? textIn('vi', why) : 'Thử lại nhé.'}`,
})

export const youPlayText = (name: Text): Text => ({
  en: `You are playing: ${textIn('en', name)}`,
  vi: `Bạn đang chơi: ${textIn('vi', name)}`,
})
