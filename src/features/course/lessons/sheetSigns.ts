import type { Lesson } from '../types'

const ONCE = { en: 'Once', vi: 'Một lần' }

export const sheetSigns: Lesson = {
  id: 'sheet-signs',
  title: { en: 'Signs on a real sheet', vi: 'Ký hiệu trên bản nhạc thật' },
  steps: [
    {
      id: 'two-staves-two-hands',
      kind: 'score',
      title: { en: 'Two [staves](staff), two hands, one moment', vi: 'Hai [khuông](staff), hai tay, cùng một lúc' },
      text: {
        en: 'Piano music joins two staves with a brace: right hand on top, left hand below. Notes in the same vertical line are played together.',
        vi: 'Nhạc piano nối hai khuông bằng dấu ngoặc: tay phải ở trên, tay trái ở dưới. Các nốt thẳng hàng dọc thì chơi cùng lúc.',
      },
      score: {
        right: 'E4:2 G4:2 C5:2 G4:2 | F4:2 A4:2 G4:4',
        left: 'C3:4 E3:4 | F3:4 C3:4',
        beatsPerBar: 4,
      },
    },
    {
      id: 'sixteenths-split-the-beat-in-four',
      kind: 'rhythm',
      title: { en: 'Two beams: four notes in a [beat](beat)', vi: 'Hai gạch nhóm: bốn nốt trong một [phách](beat)' },
      text: {
        en: 'Each extra beam or flag cuts the length in half. A [sixteenth](sixteenthNote) has two. Count "1 e and a".',
        vi: 'Mỗi gạch nhóm hoặc móc thêm vào làm độ dài giảm một nửa. [Móc kép](sixteenthNote) có hai. Đếm đều bốn tiếng trong một phách.',
      },
      picture: { kind: 'noteValues', lengths: [0.5, 1, 2] },
      rhythm: '2 0.5 0.5 0.5 0.5 1 1 2 | 0.5 0.5 0.5 0.5 2 4',
      beatsPerBar: 4,
      bpm: 66,
    },
    {
      id: 'long-short-pairs',
      kind: 'rhythm',
      title: { en: 'A dot and a short second beam: long, short', vi: 'Dấu chấm và gạch nhóm ngắn: dài, ngắn' },
      text: {
        en: 'A [dotted](dotted) [eighth](eighthNote) takes ¾ of the [beat](beat) and a [sixteenth](sixteenthNote) takes the last ¼. It sounds like skipping: looong-short, looong-short.',
        vi: '[Móc đơn](eighthNote) [chấm dôi](dotted) chiếm ¾ [phách](beat), [móc kép](sixteenthNote) chiếm ¼ còn lại. Nghe như nhảy chân sáo: dàiii-ngắn, dàiii-ngắn.',
      },
      picture: { kind: 'noteValues', lengths: [0.5, 1.5] },
      rhythm: '1.5 0.5 1.5 0.5 2 2 | 1.5 0.5 1.5 0.5 4',
      beatsPerBar: 4,
      bpm: 66,
    },
    {
      id: 'tap-long-short',
      kind: 'tap',
      title: { en: 'Tap the long-short pairs', vi: 'Gõ các cặp dài-ngắn' },
      text: { en: 'The short note leans into the next click.', vi: 'Nốt ngắn rơi sát ngay trước tiếng gõ nhịp kế tiếp.' },
      rhythm: '1.5 0.5 2 1.5 0.5 2 | 1.5 0.5 1.5 0.5 4',
      beatsPerBar: 4,
      bpm: 60,
      explain: { en: 'The long note is on the click, the short one just before the next.', vi: 'Nốt dài rơi đúng tiếng gõ, nốt ngắn ngay trước tiếng kế tiếp.' },
    },
    {
      id: 'triplets',
      kind: 'score',
      title: { en: 'A 3 over the beam: three even notes in a [beat](beat)', vi: 'Số 3 trên gạch nhóm: ba nốt đều nhau trong một [phách](beat)' },
      text: {
        en: 'That is a [triplet](triplet). Say "tri-po-let" on each beat, all three the same length.',
        vi: 'Đó là [chùm ba](triplet). Chia một phách thành ba phần bằng nhau.',
      },
      score: { right: 'G4:2 G4:2 A4:t B4:t C5:t D5:2 | E5:t D5:t C5:t B4:2 C5:4', beatsPerBar: 4 },
    },
    {
      id: 'staccato-and-accent',
      kind: 'score',
      title: { en: 'A dot below or above means short', vi: 'Dấu chấm ở trên hoặc dưới nghĩa là chơi ngắn' },
      text: {
        en: '[Staccato](staccato): let go at once, like a hot key. The [beat](beat) does not get faster. The > sign is an accent: play that note louder.',
        vi: '[Staccato](staccato) (ngắt tiếng): nhả ra ngay như chạm phím nóng. [Phách](beat) vẫn giữ nguyên tốc độ. Dấu > là dấu nhấn: chơi nốt đó mạnh hơn.',
      },
      score: { right: 'C4:2s D4:2s E4:2s F4:2s | G4:4a E4:4', beatsPerBar: 4 },
    },
    {
      id: 'what-does-this-dot-do',
      kind: 'quiz',
      title: { en: 'What do these dots tell you?', vi: 'Các dấu chấm này cho biết điều gì?' },
      picture: { kind: 'sheet', score: { right: 'G4:2s A4:2s B4:2s C5:2s', beatsPerBar: 4 } },
      answer: { en: 'Play each note short', vi: 'Chơi mỗi nốt thật ngắn' },
      others: [
        { en: 'Hold each note half as long again', vi: 'Giữ mỗi nốt dài thêm một nửa' },
        { en: 'Play each note louder', vi: 'Chơi mỗi nốt mạnh hơn' },
      ],
      explain: {
        en: 'A dot above or below the head is [staccato](staccato). A dot beside the head is the one that adds length.',
        vi: 'Chấm ở trên hoặc dưới đầu nốt là [staccato](staccato). Chấm bên cạnh đầu nốt mới là chấm dôi, làm nốt dài thêm.',
      },
    },
    {
      id: 'ties-and-slurs',
      kind: 'score',
      title: { en: 'Curves: a [slur](slur) connects, a [tie](tie) holds', vi: 'Đường cong: [dấu luyến](slur) thì liền tiếng, [dấu nối](tie) thì giữ' },
      text: {
        en: 'A curve over different notes is a slur: play them smoothly, with no gap. A curve between two of the same note is a tie: play once and hold for both.',
        vi: 'Đường cong qua các nốt khác nhau là dấu luyến: chơi liền tiếng, không ngắt. Đường cong giữa hai nốt giống nhau là dấu nối: chơi một lần rồi giữ cho cả hai.',
      },
      score: { right: '(C5:2 D5:2 E5:2 F5:2) | G5:4- G5:4', beatsPerBar: 4 },
    },
    {
      id: 'how-many-times-is-a-tie-played',
      kind: 'quiz',
      title: { en: 'How many times do you play this G?', vi: 'Bạn chơi nốt G này mấy lần?' },
      picture: { kind: 'sheet', score: { right: 'G4:4- G4:4', beatsPerBar: 4 } },
      answer: ONCE,
      others: [{ en: 'Twice', vi: 'Hai lần' }],
      explain: { en: 'Same note, joined by a [tie](tie): play once, hold 4 [beats](beat).', vi: 'Cùng một nốt, có [dấu nối](tie): chơi một lần, giữ 4 [phách](beat).' },
    },
    {
      id: 'octave-sign',
      kind: 'score',
      title: { en: '8va: play it an [octave](octave) higher', vi: '8va: chơi cao hơn một [quãng 8](octave)' },
      text: {
        en: 'It saves a stack of tiny lines above the [staff](staff). Every note under the dashed line moves up to the next key with the same name. Under a staff, 8vb means an octave lower.',
        vi: 'Nhờ ký hiệu này, người viết không cần thêm nhiều dòng kẻ phụ phía trên [khuông](staff). Mọi nốt dưới đường nét đứt được chơi ở phím cùng tên kế tiếp, cao hơn. Nếu ghi 8vb ở dưới khuông thì chơi thấp hơn một quãng 8.',
      },
      score: { right: 'C5:2 D5:2 E5:2 F5:2 | 8va[ G5:2 A5:2 B5:4 ]', beatsPerBar: 4 },
    },
    {
      id: 'which-g-under-8va',
      kind: 'quiz',
      title: { en: 'This note is written as G4. Which key do you play?', vi: 'Nốt này viết là G4. Bạn chơi phím nào?' },
      picture: { kind: 'sheet', score: { right: '8va[ G5:8 ]', beatsPerBar: 4 } },
      answer: 'G5',
      others: ['G4', 'G3'],
      explain: { en: '8va moves it up one [octave](octave): G4 becomes G5.', vi: '8va đưa nốt lên một [quãng 8](octave): G4 thành G5.' },
    },
    {
      id: 'all-the-signs-together',
      kind: 'score',
      title: { en: 'Now read them all at once', vi: 'Giờ đọc tất cả cùng lúc' },
      text: {
        en: 'Right hand: long-short pairs, then a [half note](halfNote). Left hand: a [rest](rest), then short staccato steps going up. Learn each hand alone first, then line them up [beat](beat) by beat.',
        vi: 'Tay phải: các cặp dài-ngắn rồi một [nốt trắng](halfNote). Tay trái: [dấu lặng](rest), rồi các nốt ngắt tiếng đi lên. Tập riêng từng tay trước, rồi ghép theo từng [phách](beat).',
      },
      score: {
        right: 'G5:1.5 F5:0.5 E5:1.5 G5:0.5 F5:1.5 E5:0.5 D5:1.5 F5:0.5 | E5:4 C5:4',
        left: 'r:1 C3:1s E3:1s G3:1s r:1 D3:1s F3:1s A3:1s | C3:1s E3:1s G3:1s E3:1s C3:4',
        beatsPerBar: 4,
      },
      bpm: 60,
      onGuitar: {
        text: {
          en: 'This is piano music for two hands. On guitar, follow the top [staff](staff): long-short pairs, then two [half notes](halfNote).',
          vi: 'Đây là nhạc piano cho hai tay. Với guitar, hãy theo [khuông](staff) trên: các cặp dài-ngắn, rồi hai [nốt trắng](halfNote).',
        },
      },
    },
  ],
}
