import type { Lesson } from '../types'

export const fluency: Lesson = {
  id: 'fluency',
  title: { en: 'Fluency: hear it, sing it, play it', vi: 'Thành thạo: nghe, hát, chơi' },
  steps: [
    {
      id: 'where-to-start-transcribing',
      kind: 'quiz',
      title: {
        en: 'You want to write down a song by ear. After finding the [home note](homeNote), what is the best next step?',
        vi: 'Bạn muốn chép lại một bài bằng tai. Sau khi tìm được [nốt chủ](homeNote), bước tiếp theo tốt nhất là gì?',
      },
      answer: { en: 'Find the bass notes', vi: 'Tìm các nốt bass' },
      others: [
        { en: 'Guess all the chords at once', vi: 'Đoán hết các hợp âm một lượt' },
        { en: 'Write the fastest solo first', vi: 'Chép đoạn solo nhanh nhất trước' },
      ],
      explain: {
        en: 'Home note, [bass](bass), [chord](chord) type, tune, then details. Loop two [bars](bar) at a time and sing before you play.',
        vi: 'Nốt chủ, [bass](bass), loại [hợp âm](chord), giai điệu, rồi chi tiết. Lặp từng hai [ô nhịp](bar), và hát trước khi chơi.',
      },
    },
    {
      id: 'follow-the-bass',
      kind: 'quiz',
      title: { en: 'Which [chords](chord) do you hear?', vi: 'Bạn nghe thấy các [hợp âm](chord) nào?' },
      text: { en: 'It starts at [home](homeNote) on C. Follow the lowest note.', vi: 'Nó bắt đầu ở [nốt chủ](homeNote), C. Nghe theo nốt thấp nhất.' },
      ear: 'C4+E4+G4 A3+C4+E4 F3+A3+C4 G3+B3+D4',
      answer: 'I vi IV V',
      others: ['I V vi IV', 'I IV V I'],
      explain: 'C Am F G.',
    },
    {
      id: 'sing-with-syllables',
      kind: 'learn',
      title: { en: 'Sing the [scale](scale): do re mi fa sol la ti do', vi: 'Hát [gam](scale): đô rê mi fa sol la si đô' },
      text: {
        en: 'In movable do, do is always the [home note](homeNote), so a tune keeps the same syllables in every [key](musicKey). Sing along, then sing it before you press play.',
        vi: 'Với đô di động, đô luôn là [nốt chủ](homeNote), nên một giai điệu giữ nguyên âm tiết ở mọi [giọng](musicKey). Hát theo, rồi thử hát trước khi bấm nghe.',
      },
      music: 'C4 D4 E4 F4 G4 A4 B4 C5',
      home: 'C',
      tempoMs: 600,
    },
    {
      id: 'sing-then-check',
      kind: 'play',
      title: { en: 'Sing do mi sol la sol in F [major](major), then check by playing it', vi: 'Hát đô mi sol la sol ở giọng F [trưởng](major), rồi chơi để kiểm tra' },
      text: { en: 'Do is F here.', vi: 'Ở đây đô là F.' },
      want: 'F4 A4 C5 D5 C5',
      home: 'F',
      explain: {
        en: '1 3 5 6 5 in any [key](musicKey). Singing from the page without an instrument is sight-singing.',
        vi: '1 3 5 6 5 ở mọi [giọng](musicKey). Nhìn bản nhạc mà hát không cần nhạc cụ gọi là xướng âm.',
      },
    },
    {
      id: 'improvise-with-limits',
      kind: 'learn',
      title: { en: 'Improvise: few notes, clear rhythm', vi: 'Ứng tấu: ít nốt, tiết tấu rõ' },
      text: {
        en: 'Use only C D E G A. Play a short idea, leave a gap, then answer it. Land on a [chord](chord) note when the chord changes. Listen, then make your own.',
        vi: 'Chỉ dùng C D E G A. Chơi một ý ngắn, chừa khoảng lặng, rồi đáp lại. Khi đổi [hợp âm](chord), hãy đáp xuống một nốt của hợp âm. Nghe thử, rồi tự chơi.',
      },
      music: 'E4 G4 A4 G4 E4 D4 C4',
      home: 'C',
      tempoMs: [300, 300, 300, 900, 300, 300, 900],
    },
    {
      id: 'daily-routine',
      kind: 'quiz',
      title: { en: 'You have 20 minutes a day. What builds fluency best?', vi: 'Bạn có 20 phút mỗi ngày. Cách nào giúp thành thạo tốt nhất?' },
      answer: { en: 'A little ear, reading and playing every day', vi: 'Mỗi ngày một ít luyện tai, đọc và chơi' },
      others: [
        { en: 'One long session on Sunday', vi: 'Một buổi thật dài vào Chủ nhật' },
        { en: 'Reading theory without playing', vi: 'Đọc lý thuyết mà không chơi' },
      ],
      explain: {
        en: 'Short and daily wins. The Practice page has ear, reading and rhythm drills ready for you.',
        vi: 'Tập ngắn mà đều đặn thì hiệu quả hơn. Trang Luyện tập đã có sẵn bài luyện tai, đọc nốt và tiết tấu cho bạn.',
      },
    },
  ],
}
