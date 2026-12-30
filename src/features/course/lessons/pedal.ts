import type { Lesson } from '../types'

const CHORDS = 'C4+E4+G4:8 | C4+F4+A4:8 | B3+D4+G4:8 | C4+E4+G4:8'
const JUST_AFTER = { en: 'Just after the new chord', vi: 'Ngay sau hợp âm mới' }
const LEFT_PEDAL = { en: 'The left one', vi: 'Bàn đạp bên trái' }

export const pedal: Lesson = {
  id: 'pedal',
  title: { en: 'The pedals', vi: 'Bàn đạp (pedal)' },
  instrument: 'piano',
  steps: [
    {
      id: 'the-pedal-lets-strings-ring',
      kind: 'score',
      title: { en: 'The right [pedal](pedal) lets notes ring', vi: '[Bàn đạp](pedal) phải giữ cho nốt ngân' },
      text: {
        en: 'While it is down, every note keeps sounding after you let go of the key. "Ped." means press, the line means hold, and the end of the line means lift. Older sheets print * for lift. Keep your heel on the floor.',
        vi: 'Khi đạp xuống, mọi nốt vẫn vang sau khi bạn nhả phím. "Ped." là đạp xuống, đường kẻ là giữ, hết đường kẻ là nhả. Bản nhạc cũ dùng dấu * để báo nhả. Giữ gót chân trên sàn.',
      },
      score: { right: 'C4:1 E4:1 G4:1 C5:1 E5:4 | C4:1 E4:1 G4:1 C5:1 E5:4', beatsPerBar: 4, pedal: '8-16' },
    },
    {
      id: 'one-pedal-for-all-is-muddy',
      kind: 'score',
      title: { en: 'Never lifting makes mud', vi: 'Không nhả bàn đạp thì tiếng bị đục' },
      text: {
        en: 'Four different [chords](chord) under one pedal. Every old note stays and fights with the new chord. Listen, then compare with the next step.',
        vi: 'Bốn [hợp âm](chord) khác nhau với một lần đạp. Mọi nốt cũ vẫn còn vang và chỏi với hợp âm mới. Nghe thử, rồi so với bước sau.',
      },
      score: { right: CHORDS, beatsPerBar: 4, pedal: '0-32' },
      bpm: 100,
    },
    {
      id: 'change-with-the-chord',
      kind: 'score',
      title: { en: 'Change the [pedal](pedal) with each [chord](chord)', vi: 'Thay [bàn đạp](pedal) theo từng [hợp âm](chord)' },
      text: {
        en: 'The notch in the line means up and down again. Lift as the new chord sounds, then press again right after it. The chords join with no gap and no mud.',
        vi: 'Chỗ gãy trên đường kẻ nghĩa là nhả rồi đạp lại. Nhả đúng lúc hợp âm mới vang lên, rồi đạp lại ngay sau đó. Các hợp âm nối liền mà không bị đục.',
      },
      score: { right: CHORDS, beatsPerBar: 4, pedal: '0-8 8-16 16-24 24-32' },
      bpm: 100,
    },
    {
      id: 'when-does-the-pedal-go-down',
      kind: 'quiz',
      title: { en: 'When do you press the [pedal](pedal) again?', vi: 'Khi nào thì đạp lại [bàn đạp](pedal)?' },
      answer: JUST_AFTER,
      others: [
        { en: 'Just before the new chord', vi: 'Ngay trước hợp âm mới' },
        { en: 'Halfway through the old chord', vi: 'Giữa chừng hợp âm cũ' },
      ],
      explain: {
        en: 'Pressing before it would catch the old [chord](chord) too. After it, only the new notes ring.',
        vi: 'Đạp trước đó sẽ giữ luôn cả [hợp âm](chord) cũ. Đạp sau thì chỉ có nốt mới ngân.',
      },
    },
    {
      id: 'pedal-frees-the-left-hand',
      kind: 'score',
      title: { en: 'The [pedal](pedal) holds the bass while your hand moves', vi: '[Bàn đạp](pedal) giữ nốt trầm khi tay di chuyển' },
      text: {
        en: 'In a waltz the left hand plays a low note, then jumps up for two [chords](chord). The pedal keeps the low note alive for the whole [bar](bar).',
        vi: 'Trong điệu valse, tay trái bấm một nốt trầm rồi nhảy lên chơi hai [hợp âm](chord). Bàn đạp giữ nốt trầm vang hết [ô nhịp](bar).',
      },
      score: {
        right: 'G4:6 | A4:6 | G4:4 F4:2 | E4:6',
        left: 'C3:2 G3+C4:2 G3+C4:2 | F3:2 A3+C4:2 A3+C4:2 | G3:2 B3+D4:2 B3+D4:2 | C3:2 G3+C4:2 G3+C4:2',
        beatsPerBar: 3,
        pedal: '0-6 6-12 12-18 18-24',
      },
      bpm: 96,
    },
    {
      id: 'which-pedal-is-softer',
      kind: 'quiz',
      title: { en: 'Which [pedal](pedal) makes the piano softer?', vi: '[Bàn đạp](pedal) nào làm tiếng đàn nhỏ và mềm hơn?' },
      text: {
        en: 'Most pianos have two or three. The right one is the one you use almost all the time.',
        vi: 'Hầu hết đàn có hai hoặc ba bàn đạp. Bàn đạp phải là cái bạn dùng gần như mọi lúc.',
      },
      answer: LEFT_PEDAL,
      others: [{ en: 'The right one', vi: 'Bàn đạp bên phải' }],
      explain: {
        en: 'Sheets write "una corda" to press it and "tre corde" to lift it. A middle pedal differs: on many uprights it mutes the piano for practice, on grands it holds only the notes already down.',
        vi: 'Trên bản nhạc, "una corda" là đạp xuống và "tre corde" là nhả ra. Bàn đạp giữa thì tùy đàn: nhiều đàn đứng dùng nó để giảm tiếng khi tập, đàn cánh dùng nó để chỉ giữ các nốt đang bấm.',
      },
    },
  ],
}
