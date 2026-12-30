import type { Lesson } from '../types'

export const orchestration: Lesson = {
  id: 'orchestration',
  title: { en: 'Writing for other instruments', vi: 'Viết cho các nhạc cụ khác' },
  steps: [
    {
      id: 'four-families',
      kind: 'quiz',
      title: {
        en: 'The orchestra has four families: strings, woodwinds, brass and percussion. Where is the French horn?',
        vi: 'Dàn nhạc có bốn bộ: dây, gỗ, đồng và gõ. Kèn horn thuộc bộ nào?',
      },
      answer: { en: 'Brass', vi: 'Bộ đồng' },
      others: [
        { en: 'Woodwinds', vi: 'Bộ gỗ' },
        { en: 'Percussion', vi: 'Bộ gõ' },
      ],
      explain: {
        en: 'Brass players buzz their lips. The saxophone is metal but uses a reed, so it is a woodwind.',
        vi: 'Người chơi kèn đồng rung môi. Saxophone bằng kim loại nhưng dùng dăm, nên thuộc bộ gỗ.',
      },
    },
    {
      id: 'lowest-notes',
      kind: 'learn',
      title: { en: 'Every instrument has a lowest note', vi: 'Nhạc cụ nào cũng có nốt thấp nhất' },
      text: {
        en: 'The violin stops at G3, the flute at about C4, the viola at C3. Normally nobody can play below that. Each also has a comfortable range that sounds best.',
        vi: 'Violin thấp nhất là G3, flute khoảng C4, viola là C3. Bình thường không ai chơi thấp hơn được. Mỗi nhạc cụ cũng có một âm khu thoải mái nghe đẹp nhất.',
      },
      music: 'G3 C4 C3',
    },
    {
      id: 'can-the-violin-play-it',
      kind: 'quiz',
      title: { en: 'Your violin part has an E3. What is wrong?', vi: 'Bè violin của bạn có nốt E3. Sai ở đâu?' },
      answer: { en: 'It is below the violin’s lowest string', vi: 'Nó thấp hơn dây thấp nhất của violin' },
      others: [
        { en: 'It is too high', vi: 'Nó quá cao' },
        { en: 'Nothing is wrong', vi: 'Không sai gì cả' },
      ],
      explain: {
        en: 'The violin’s lowest note is G3. Give E3 to the viola or cello.',
        vi: 'Nốt thấp nhất của violin là G3. Hãy giao E3 cho viola hoặc cello.',
      },
    },
    {
      id: 'transposing-instruments',
      kind: 'learn',
      title: { en: 'Some instruments read one note and sound another', vi: 'Có nhạc cụ đọc nốt này nhưng phát ra nốt khác' },
      text: {
        en: 'A trumpet or clarinet in B♭ reads C and you hear B♭, a [whole step](wholeStep) lower. So write its part a whole step higher. Guitar shifts too: it sounds an [octave](octave) lower than written.',
        vi: 'Trumpet hoặc clarinet giọng B♭ đọc C thì vang lên B♭, thấp hơn [một cung](wholeStep). Vì vậy phải viết bè của nó cao hơn một cung. Guitar cũng dịch như vậy: tiếng thấp hơn nốt viết một [quãng 8](octave).',
      },
      music: 'C5 Bb4',
      tempoMs: 900,
    },
    {
      id: 'what-does-the-trumpet-sound',
      kind: 'play',
      title: { en: 'A B♭ trumpet reads E. Play the note you hear', vi: 'Trumpet giọng B♭ đọc E. Chơi nốt bạn nghe thấy' },
      text: { en: 'It sounds a [whole step](wholeStep) lower.', vi: 'Nó vang thấp hơn [một cung](wholeStep).' },
      want: 'D5',
      explain: { en: 'E on paper, D in the air.', vi: 'Trên giấy là E, vang lên là D.' },
    },
    {
      id: 'texture',
      kind: 'score',
      title: { en: 'Texture: how many layers at once', vi: 'Kết cấu: bao nhiêu lớp cùng lúc' },
      text: {
        en: 'First a tune alone (monophony), then the tune over [chords](chord) (homophony). Several equal tunes, as in counterpoint, are polyphony. Changing texture keeps a long piece alive.',
        vi: 'Đầu tiên là giai điệu một mình (đơn âm), rồi giai điệu trên nền [hợp âm](chord) (chủ điệu). Nhiều giai điệu ngang nhau, như đối âm, là phức điệu. Đổi kết cấu giúp một bài dài luôn sống động.',
      },
      score: {
        right: 'E4:2 G4:2 A4:2 G4:2 | E4:2 D4:2 C4:4 | E4:2 G4:2 A4:2 G4:2 | E4:2 D4:2 C4:4',
        left: 'r:8 | r:8 | C3+E3+G3:4 F3+A3+C4:4 | G3+B3:4 C3+E3+G3:4',
        beatsPerBar: 4,
      },
      bpm: 96,
    },
    {
      id: 'spacing',
      kind: 'learn',
      title: { en: 'Wide below, close above', vi: 'Thấp thì thưa, cao thì dày' },
      text: {
        en: 'Close notes sound muddy when they are low. First C [major](major) packed at the bottom, then spread out. Copy the second one when you arrange.',
        vi: 'Các nốt sát nhau ở âm vực thấp nghe đục. Đầu tiên là C [trưởng](major) dồn ở dưới, sau đó là trải rộng. Khi phối khí, hãy làm như cách thứ hai.',
      },
      music: 'C3+E3+G3 C3+G3+E4+C5',
      home: 'C',
      tempoMs: 1500,
    },
  ],
}
