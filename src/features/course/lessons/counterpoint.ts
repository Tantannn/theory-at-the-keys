import type { Lesson } from '../types'

const CONTRARY = { en: 'Contrary motion', vi: 'Chuyển động ngược chiều' }

export const counterpoint: Lesson = {
  id: 'counterpoint',
  title: { en: 'Counterpoint: two tunes at once', vi: 'Đối âm: hai giai điệu cùng lúc' },
  steps: [
    {
      id: 'note-against-note',
      kind: 'score',
      title: { en: 'First species: one note against one', vi: 'Loại một: một nốt đối một nốt' },
      text: {
        en: 'Write a second line over a given one. Where they meet, use [thirds](third), sixths, fifths and octaves. Both lines should be singable alone. Listen to each hand by itself.',
        vi: 'Viết thêm một bè trên bè cho sẵn. Khi gặp nhau, dùng [quãng 3](third), 6, 5 và 8. Mỗi bè phải hát riêng được. Hãy nghe riêng từng tay.',
      },
      score: { right: 'C5:4 B4:4 | A4:4 G4:4 | B4:4 C5:4', left: 'C3:4 D3:4 | F3:4 E3:4 | D3:4 C3:4', beatsPerBar: 4 },
      bpm: 88,
    },
    {
      id: 'which-motion',
      kind: 'quiz',
      title: { en: 'One line goes up while the other goes down. What is that?', vi: 'Một bè đi lên trong khi bè kia đi xuống. Đó là gì?' },
      answer: CONTRARY,
      others: [
        { en: 'Parallel motion', vi: 'Chuyển động song song' },
        { en: 'Oblique motion', vi: 'Chuyển động chếch' },
      ],
      explain: {
        en: 'It keeps the lines independent. Parallel moves together by the same distance, and oblique means one line stays still.',
        vi: 'Nó giữ cho hai bè độc lập. Song song là cùng đi một khoảng như nhau, còn chếch là một bè đứng yên.',
      },
    },
    {
      id: 'why-parallel-fifths-are-avoided',
      kind: 'learn',
      title: { en: '[Parallel fifths](parallelFifths) melt two lines into one', vi: '[Quãng 5 song song](parallelFifths) làm hai bè hòa thành một' },
      text: {
        en: '[Fifths](fifth) and octaves blend so well that, moving in step, you stop hearing two [voices](voice). Classical writing avoids them. Rock power chords use exactly this sound on purpose.',
        vi: '[Quãng 5](fifth) và 8 hòa quyện đến mức khi cùng di chuyển, bạn không còn nghe ra hai [bè](voice). Nhạc cổ điển tránh điều này. Power chord của rock lại cố tình dùng nó.',
      },
      music: 'C4+G4 D4+A4 E4+B4 D4+A4 C4+G4',
      tempoMs: 700,
    },
    {
      id: 'two-notes-against-one',
      kind: 'score',
      title: { en: 'Second species: two notes against one', vi: 'Loại hai: hai nốt đối một nốt' },
      text: {
        en: 'Now the upper line moves twice as fast. A clash may pass by on the weak half, but the strong [beat](beat) stays sweet. Later species use four notes, held notes, then a mix.',
        vi: 'Giờ bè trên đi nhanh gấp đôi. Âm nghịch có thể lướt qua ở nửa phách nhẹ, nhưng [phách](beat) mạnh vẫn phải thuận. Các loại sau dùng bốn nốt, nốt ngân qua, rồi trộn tất cả.',
      },
      score: { right: 'E4:4 G4:4 | F4:4 B4:4 | C5:8', left: 'C3:8 | D3:8 | C3:8', beatsPerBar: 4 },
      bpm: 100,
    },
    {
      id: 'a-round-is-counterpoint',
      kind: 'score',
      title: { en: 'A round: the same tune, starting later', vi: 'Canon: cùng giai điệu, vào sau' },
      text: {
        en: 'Frère Jacques. The left hand copies the right hand two [bars](bar) later, and they fit. Copying another [voice](voice) is called imitation. Fugues grow from this idea.',
        vi: 'Frère Jacques (Kìa con bướm vàng). Tay trái lặp lại tay phải sau hai [ô nhịp](bar), và chúng khớp nhau. Lặp lại [bè](voice) khác gọi là mô phỏng. Fugue phát triển từ ý tưởng này.',
      },
      score: {
        right: 'C5:2 D5:2 E5:2 C5:2 | C5:2 D5:2 E5:2 C5:2 | E5:2 F5:2 G5:4 | E5:2 F5:2 G5:4',
        left: 'r:8 | r:8 | C3:2 D3:2 E3:2 C3:2 | C3:2 D3:2 E3:2 C3:2',
        beatsPerBar: 4,
      },
      bpm: 100,
    },
    {
      id: 'which-interval-is-consonant',
      kind: 'quiz',
      title: { en: 'The lower [voice](voice) sings C. Which note above it is safe on a strong [beat](beat)?', vi: '[Bè](voice) dưới hát nốt C. Nốt nào ở bè trên sẽ hòa hợp với nó khi vang lên ở [phách](beat) mạnh?' },
      answer: 'E',
      others: ['D', 'B'],
      explain: { en: 'C to E is a [third](third). D and B clash with C, so they only pass by.', vi: 'C đến E là [quãng 3](third). D và B chỏi với C nên chỉ được lướt qua.' },
    },
  ],
}
