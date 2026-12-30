import type { Term } from './types'

/** Chords and how they move. */
export const CHORD_TERMS = {
  chord: {
    name: { en: 'Chord', vi: 'Hợp âm' },
    help: {
      en: 'Three or more notes that sound together. C E G is a C major chord.',
      vi: 'Từ ba nốt trở lên vang cùng lúc. C E G là hợp âm C trưởng.',
    },
    keys: 'C4 E4 G4',
    home: 'C',
  },
  triad: {
    name: { en: 'Triad', vi: 'Hợp âm ba nốt' },
    help: {
      en: 'A chord of three notes: root, third and fifth. C E G.',
      vi: 'Hợp âm có ba nốt: nốt gốc, nốt thứ ba và nốt thứ năm. C E G.',
    },
    keys: 'C4 E4 G4',
    home: 'C',
  },
  root: {
    name: { en: 'Root', vi: 'Nốt gốc' },
    help: {
      en: 'The note a chord is built on and named after. The root of G major is G.',
      vi: 'Nốt dùng để dựng và gọi tên hợp âm. Nốt gốc của G trưởng là G.',
    },
    keys: 'G3 B3 D4',
    home: 'G',
  },
  bass: {
    name: { en: 'Bass', vi: 'Bè trầm' },
    help: {
      en: 'The lowest notes you hear.',
      vi: 'Những nốt thấp nhất bạn nghe thấy.',
    },
  },
  inversion: {
    name: { en: 'Inversion', vi: 'Thể đảo' },
    help: {
      en: 'The same chord with a different note at the bottom. E G C is C major with E lowest.',
      vi: 'Vẫn hợp âm đó nhưng nốt khác nằm dưới cùng. E G C là C trưởng với E thấp nhất.',
    },
    keys: 'E4 G4 C5',
    home: 'C',
  },
  barreChord: {
    name: { en: 'Barre chord', vi: 'Hợp âm chặn' },
    help: {
      en: 'A guitar chord where one finger presses all or most strings, so the shape can slide along the neck.',
      vi: 'Hợp âm guitar dùng một ngón chặn gần hết các dây, nên thế bấm có thể trượt dọc cần đàn.',
    },
  },
  romanNumeral: {
    name: { en: 'Chord numbers', vi: 'Số bậc hợp âm' },
    help: {
      en: 'Count the notes of the key: IV is the chord on note 4, V on note 5. Capitals are major, small letters are minor. In C: I = C, IV = F, V = G, vi = Am.',
      vi: 'Đếm các nốt của giọng: IV là hợp âm trên nốt 4, V trên nốt 5. Chữ hoa là trưởng, chữ thường là thứ. Ở C: I = C, IV = F, V = G, vi = Am.',
    },
  },
  diminished: {
    name: { en: 'Diminished', vi: 'Giảm' },
    help: {
      en: 'A tense chord: 3 half steps, then 3 more. B D F. For an interval: a half step smaller than perfect or minor.',
      vi: 'Hợp âm căng: 3 nửa cung, rồi thêm 3. B D F. Với quãng: nhỏ hơn quãng đúng hoặc quãng thứ nửa cung.',
    },
    keys: 'B3 D4 F4',
    home: 'B',
  },
  augmented: {
    name: { en: 'Augmented', vi: 'Tăng' },
    help: {
      en: 'A floating chord: 4 half steps, then 4 more. C E G♯. For an interval: a half step larger than perfect or major.',
      vi: 'Hợp âm lơ lửng: 4 nửa cung, rồi thêm 4. C E G♯. Với quãng: lớn hơn quãng đúng hoặc quãng trưởng nửa cung.',
    },
    keys: 'C4 E4 G#4',
    home: 'C',
  },
  diminishedSeventh: {
    name: { en: 'Diminished seventh chord', vi: 'Hợp âm giảm bảy' },
    help: {
      en: 'Four notes, each 3 half steps above the last. Written °7. C♯ E G B♭.',
      vi: 'Bốn nốt, nốt sau cao hơn nốt trước 3 nửa cung. Viết là °7. C♯ E G B♭.',
    },
    keys: 'C#4 E4 G4 Bb4',
    home: 'C#',
  },
  seventhChord: {
    name: { en: 'Seventh chord', vi: 'Hợp âm bảy' },
    help: {
      en: 'A three-note chord with one more third on top. G B D F is G7.',
      vi: 'Hợp âm ba nốt chồng thêm một quãng 3. G B D F là G7.',
    },
    keys: 'G3 B3 D4 F4',
    home: 'G',
  },
  sus: {
    name: { en: 'Sus chord', vi: 'Hợp âm sus' },
    help: {
      en: 'The third is swapped for the second or fourth, so it is neither major nor minor. Csus4 is C F G.',
      vi: 'Nốt thứ ba được thay bằng nốt thứ hai hoặc thứ tư, nên không trưởng cũng không thứ. Csus4 là C F G.',
    },
    keys: 'C4 F4 G4',
    home: 'C',
  },
  cadence: {
    name: { en: 'Cadence', vi: 'Kiểu kết' },
    help: {
      en: 'The chords that end a phrase, like punctuation. V to I is a full stop.',
      vi: 'Các hợp âm kết thúc một câu nhạc, như dấu câu. V về I là dấu chấm hết.',
    },
  },
  dominant: {
    name: { en: 'Dominant', vi: 'Hợp âm át' },
    help: {
      en: 'The V chord. It pulls back home. In C major it is G.',
      vi: 'Hợp âm V. Nó hút về hợp âm chủ. Ở C trưởng, đó là G.',
    },
    keys: 'G3 B3 D4',
    home: 'G',
  },
  secondaryDominant: {
    name: { en: 'Secondary dominant', vi: 'Hợp âm át phụ' },
    help: {
      en: 'A V chord that pulls to a chord other than home. V/V means “the V of V”: in C it is D, which pulls to G.',
      vi: 'Hợp âm V hút về một hợp âm khác, không phải hợp âm chủ. V/V nghĩa là "V của V": ở C đó là D, hút về G.',
    },
    keys: 'D4 F#4 A4',
    home: 'D',
  },
  borrowedChord: {
    name: { en: 'Borrowed chord', vi: 'Hợp âm vay mượn' },
    help: {
      en: 'A chord taken from the minor key with the same home note, or the other way round. Fm in C major.',
      vi: 'Hợp âm lấy từ giọng thứ có cùng nốt chủ, hoặc ngược lại. Fm trong C trưởng.',
    },
    keys: 'F4 Ab4 C5',
    home: 'F',
  },
  neapolitan: {
    name: { en: 'Neapolitan chord', vi: 'Hợp âm Napoli' },
    help: {
      en: 'The major chord a half step above the home note. It usually comes just before V.',
      vi: 'Hợp âm trưởng cao hơn nốt chủ nửa cung. Thường đứng ngay trước V.',
    },
  },
  tritoneSubstitution: {
    name: { en: 'Tritone substitution', vi: 'Thay thế tritone' },
    help: {
      en: 'Replacing a V7 chord with the 7 chord 6 half steps away. Both share the same tense pair of notes.',
      vi: 'Thay hợp âm V7 bằng hợp âm 7 cách nó 6 nửa cung. Cả hai có chung cặp nốt căng.',
    },
  },
  quartal: {
    name: { en: 'Quartal chord', vi: 'Hợp âm quãng 4' },
    help: {
      en: 'A chord built by stacking fourths instead of thirds. D G C.',
      vi: 'Hợp âm dựng bằng cách chồng quãng 4 thay vì quãng 3. D G C.',
    },
    keys: 'D4 G4 C5',
    home: 'D',
  },
  mode: {
    name: { en: 'Mode', vi: 'Điệu thức' },
    help: {
      en: 'The notes of a major scale with a different note as home. The white keys from D to D are D Dorian.',
      vi: 'Các nốt của một gam trưởng nhưng lấy nốt khác làm nốt chủ. Các phím trắng từ D đến D là D Dorian.',
    },
    keys: 'D4 E4 F4 G4 A4 B4 C5 D5',
    home: 'D',
  },
  modulation: {
    name: { en: 'Modulation', vi: 'Chuyển giọng' },
    help: {
      en: 'Moving to a new key, with a new home note, in the middle of a piece.',
      vi: 'Chuyển sang giọng mới, với nốt chủ mới, ngay giữa bài.',
    },
  },
  leadingNote: {
    name: { en: 'Leading note', vi: 'Nốt dẫn' },
    help: {
      en: 'The seventh note of the scale, a half step below home. It wants to rise to it. B in C major.',
      vi: 'Nốt thứ bảy của gam, thấp hơn nốt chủ nửa cung và muốn đi lên đó. B trong C trưởng.',
    },
    keys: 'B4 C5',
    home: 'C',
  },
  voice: {
    name: { en: 'Voice', vi: 'Bè' },
    help: {
      en: 'One line of notes that a single singer or player could follow.',
      vi: 'Một dòng nốt mà một người hát hoặc chơi có thể đi theo.',
    },
  },
  parallelFifths: {
    name: { en: 'Parallel fifths', vi: 'Quãng 5 song song' },
    help: {
      en: 'Two lines a fifth apart that move the same way and stay a fifth apart. They blend into one.',
      vi: 'Hai bè cách nhau quãng 5, đi cùng hướng và vẫn cách quãng 5. Nghe như hòa thành một.',
    },
  },
} as const satisfies Record<string, Term>
