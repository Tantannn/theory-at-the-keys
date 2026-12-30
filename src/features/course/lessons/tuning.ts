import type { Lesson } from '../types'

export const tuning: Lesson = {
  id: 'tuning',
  title: { en: 'Overtones and tuning', vi: 'Âm bồi và cách lên dây' },
  steps: [
    {
      id: 'one-note-is-many',
      kind: 'learn',
      title: { en: 'One low note contains many higher ones', vi: 'Một nốt trầm chứa nhiều âm bồi cao hơn' },
      text: {
        en: 'A string swings as a whole, in halves, in thirds and so on, all at once. From a low C the series runs C, C, G, C, E, G and a slightly low B♭. How strong each one is shapes the tone color.',
        vi: 'Một sợi dây rung ở toàn bộ chiều dài, rồi ở một nửa, một phần ba chiều dài… tất cả cùng một lúc. Bắt đầu từ nốt C trầm, chuỗi âm bồi là C, C, G, C, E, G và một nốt B♭ hơi thấp hơn cao độ chuẩn. Độ mạnh yếu của từng âm bồi tạo nên âm sắc.',
      },
      music: 'C3 C4 G4 C5 E5 G5 Bb5',
      home: 'C',
    },
    {
      id: 'the-major-chord-is-in-nature',
      kind: 'quiz',
      title: { en: 'Numbers 4, 5 and 6 of that series are C, E, G. Which [chord](chord) is that?', vi: 'Âm số 4, 5 và 6 của chuỗi đó là C, E, G. Đó là [hợp âm](chord) gì?' },
      ear: 'C5+E5+G5',
      answer: { en: 'A major chord', vi: 'Hợp âm trưởng' },
      others: [
        { en: 'A minor chord', vi: 'Hợp âm thứ' },
        { en: 'A diminished chord', vi: 'Hợp âm giảm' },
      ],
      explain: {
        en: 'This is often given as one reason [major](major) sounds so settled.',
        vi: 'Đây thường được xem là một lý do khiến hợp âm [trưởng](major) nghe ổn định.',
      },
    },
    {
      id: 'octaves-double',
      kind: 'quiz',
      title: { en: 'A4 vibrates 440 times a second. What about A5?', vi: 'A4 rung 440 lần mỗi giây. Còn A5?' },
      ear: 'A4 A5',
      answer: '880',
      others: ['660', '452'],
      explain: {
        en: 'An [octave](octave) doubles the speed, 2:1. A pure [fifth](fifth) is 3:2, so 660 is a pure E5.',
        vi: 'Lên một [quãng 8](octave) thì tốc độ gấp đôi, 2:1. [Quãng 5](fifth) thuần là 3:2, nên 660 là E5 thuần.',
      },
    },
    {
      id: 'pure-or-equal',
      kind: 'learn',
      title: { en: 'Pianos and guitars are slightly out of tune, on purpose', vi: 'Piano và guitar đều hơi lệch so với âm thuần, và đó là điều có chủ ý' },
      text: {
        en: 'Just intonation uses pure ratios: sweet in one [key](musicKey), sour in others. Equal temperament makes all 12 [half steps](halfStep) the same, so every key works. The cost: [major thirds](majorThird) are 14 hundredths of a half step too wide. [Fifths](fifth) are almost pure.',
        vi: 'Lên dây thuần sử dụng các tỉ lệ số nguyên: nghe êm trong một [giọng](musicKey), nhưng có thể nghe chênh phô ở giọng khác. Bình quân luật chia quãng 8 thành 12 [nửa cung](halfStep) bằng nhau, nhờ đó có thể chơi ở mọi giọng. Cái giá phải trả: [quãng 3 trưởng](majorThird) rộng hơn quãng 3 trưởng thuần khoảng 14 cent (14% của một nửa cung). [Quãng 5](fifth) thì gần như thuần.',
      },
      music: 'C4+G4 C4+E4 C4+E4+G4',
      home: 'C',
      tempoMs: 1500,
    },
    {
      id: 'why-equal-temperament',
      kind: 'quiz',
      title: { en: 'Why do pianos and guitars use equal temperament?', vi: 'Vì sao piano và guitar dùng bình quân luật?' },
      answer: { en: 'So every key is equally usable', vi: 'Để giọng nào cũng dùng được như nhau' },
      others: [
        { en: 'So every chord is perfectly pure', vi: 'Để mọi hợp âm thuần tuyệt đối' },
        { en: 'So the strings last longer', vi: 'Để dây đàn bền hơn' },
      ],
      explain: {
        en: 'Choirs and string players can bend each [chord](chord) toward pure tuning as they go.',
        vi: 'Hợp xướng và người chơi đàn dây có thể chỉnh từng [hợp âm](chord) về gần thuần ngay khi biểu diễn.',
      },
    },
    {
      id: 'between-the-keys',
      kind: 'quiz',
      title: { en: 'Microtonal music uses notes between the [half steps](halfStep). What is a quarter tone?', vi: 'Nhạc vi cung dùng các nốt nằm giữa các [nửa cung](halfStep). Một phần tư cung là gì?' },
      answer: { en: 'Half of a half step', vi: 'Một nửa của nửa cung' },
      others: [
        { en: 'Four half steps', vi: 'Bốn nửa cung' },
        { en: 'A quarter note', vi: 'Một nốt đen' },
      ],
      explain: {
        en: 'Arabic and Turkish music use steps smaller than a half step. This app can only play the 12 equal notes.',
        vi: 'Nhạc Ả Rập và Thổ Nhĩ Kỳ dùng những bước nhỏ hơn nửa cung. Ứng dụng này chỉ chơi được 12 nốt chia đều.',
      },
    },
  ],
}
