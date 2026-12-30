import type { Lesson } from '../types'

export const ledgerLines: Lesson = {
  id: 'ledger-lines',
  title: { en: 'Notes beyond the staff', vi: 'Nốt nằm ngoài khuông nhạc' },
  steps: [
    {
      id: 'short-lines-extend-the-staff',
      kind: 'learn',
      title: { en: 'Short lines extend the [staff](staff)', vi: 'Dòng kẻ phụ nối dài [khuông nhạc](staff)' },
      text: {
        en: 'Past the top line, G and A come next. A sits on its own short line, called a [ledger line](ledgerLine). Keep counting: line, space, line, space.',
        vi: 'Qua dòng trên cùng là G rồi A. A nằm trên một dòng ngắn riêng, gọi là [dòng kẻ phụ](ledgerLine). Cứ đếm tiếp: dòng, khe, dòng, khe.',
      },
      music: 'F5 G5 A5 B5',
      picture: { kind: 'staff', clef: 'treble' },
    },
    {
      id: 'below-the-treble-staff',
      kind: 'learn',
      title: { en: 'It works below the [staff](staff) too', vi: 'Ở phía dưới [khuông](staff) cũng vậy' },
      text: {
        en: 'D hangs under the staff, [middle C](middleC) sits on the first short line, B hangs under that line, and A sits on the second.',
        vi: 'D nằm ngay dưới khuông, [C giữa](middleC) nằm trên dòng kẻ phụ thứ nhất, B nằm ngay dưới dòng đó, và A nằm trên dòng thứ hai.',
      },
      music: 'D4 C4 B3 A3',
      picture: { kind: 'staff', clef: 'treble' },
    },
    {
      id: 'play-this-note-a5',
      kind: 'play',
      title: { en: 'Play this note', vi: 'Chơi nốt này' },
      text: { en: 'The top line of the [staff](staff) is F.', vi: 'Dòng trên cùng của [khuông](staff) là F.' },
      want: 'A5',
      picture: { kind: 'staff', clef: 'treble' },
      explain: { en: 'A, on the first line above the staff.', vi: 'A, trên dòng kẻ phụ đầu tiên phía trên.' },
    },
    {
      id: 'play-this-note-b3',
      kind: 'play',
      title: { en: 'Play this note', vi: 'Chơi nốt này' },
      text: { en: 'Start from [middle C](middleC) and go one place down.', vi: 'Bắt đầu từ [C giữa](middleC) rồi xuống một bậc.' },
      want: 'B3',
      picture: { kind: 'staff', clef: 'treble' },
      explain: { en: 'B, just under the middle C line.', vi: 'B, ngay dưới dòng của C giữa.' },
    },
    {
      id: 'same-note-two-staves',
      kind: 'quiz',
      title: { en: '[Middle C](middleC) is below the treble [staff](staff). Where is it on the bass staff?', vi: '[C giữa](middleC) nằm dưới [khuông](staff) khóa Sol. Trên khuông khóa Fa nó ở đâu?' },
      answer: { en: 'One short line above it', vi: 'Trên một dòng kẻ phụ phía trên' },
      others: [
        { en: 'One short line below it', vi: 'Trên một dòng kẻ phụ phía dưới' },
        { en: 'On the middle line', vi: 'Trên dòng chính giữa' },
      ],
      explain: {
        en: 'The two staves meet at middle C. That one short line is all that lies between them.',
        vi: 'Hai khuông gặp nhau ở C giữa. Giữa chúng chỉ có đúng một dòng ngắn ấy.',
      },
    },
  ],
}
