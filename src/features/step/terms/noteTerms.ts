import type { Term } from './types'

/** Steps, scales, keys and intervals. */
export const NOTE_TERMS = {
  halfStep: {
    name: { en: 'Half step', vi: 'Nửa cung' },
    help: {
      en: 'The smallest move: from one piano key or guitar fret to the very next. C to C♯.',
      vi: 'Bước nhỏ nhất: từ một phím đàn sang phím ngay cạnh. C đến C♯.',
    },
    keys: 'C4 C#4',
    home: 'C',
  },
  wholeStep: {
    name: { en: 'Whole step', vi: 'Một cung' },
    help: {
      en: 'Two half steps. C to D.',
      vi: 'Bằng hai nửa cung. C đến D.',
    },
    keys: 'C4 D4',
    home: 'C',
  },
  sharp: {
    name: { en: 'Sharp (♯)', vi: 'Dấu thăng (♯)' },
    help: {
      en: 'Raises a note by a half step. C♯ is just above C.',
      vi: 'Nâng nốt lên nửa cung. C♯ nằm ngay trên C.',
    },
    keys: 'C4 C#4',
    home: 'C',
  },
  flat: {
    name: { en: 'Flat (♭)', vi: 'Dấu giáng (♭)' },
    help: {
      en: 'Lowers a note by a half step. B♭ is just below B.',
      vi: 'Hạ nốt xuống nửa cung. B♭ nằm ngay dưới B.',
    },
    keys: 'Bb4 B4',
    home: 'B',
  },
  octave: {
    name: { en: 'Octave', vi: 'Quãng 8' },
    help: {
      en: 'From a note to the next one with the same name, 12 half steps away. C to the next C.',
      vi: 'Từ một nốt đến nốt cùng tên kế tiếp, cách 12 nửa cung. C đến C kế tiếp.',
    },
    keys: 'C4 C5',
    home: 'C',
  },
  scale: {
    name: { en: 'Scale', vi: 'Gam' },
    help: {
      en: 'Notes in order, going up or down by a fixed pattern of steps. C D E F G A B C is the C major scale.',
      vi: 'Các nốt xếp theo thứ tự, đi lên hoặc xuống theo một công thức cố định. C D E F G A B C là gam C trưởng.',
    },
    keys: 'C4 D4 E4 F4 G4 A4 B4 C5',
    home: 'C',
  },
  majorScale: {
    name: { en: 'Major scale', vi: 'Gam trưởng' },
    help: {
      en: 'Seven notes with this pattern: whole, whole, half, whole, whole, whole, half. Sounds bright.',
      vi: 'Bảy nốt theo công thức: một, một, nửa, một, một, một, nửa (cung). Nghe sáng.',
    },
    keys: 'C4 D4 E4 F4 G4 A4 B4 C5',
    home: 'C',
  },
  minorScale: {
    name: { en: 'Minor scale', vi: 'Gam thứ' },
    help: {
      en: 'Seven notes with this pattern: whole, half, whole, whole, half, whole, whole. Sounds darker than major.',
      vi: 'Bảy nốt theo công thức: một, nửa, một, một, nửa, một, một (cung). Nghe tối hơn gam trưởng.',
    },
    keys: 'A3 B3 C4 D4 E4 F4 G4 A4',
    home: 'A',
  },
  naturalMinor: {
    name: { en: 'Natural minor', vi: 'Thứ tự nhiên' },
    help: {
      en: 'The plain minor scale. A B C D E F G.',
      vi: 'Gam thứ cơ bản, không đổi nốt nào. A B C D E F G.',
    },
    keys: 'A3 B3 C4 D4 E4 F4 G4 A4',
    home: 'A',
  },
  harmonicMinor: {
    name: { en: 'Harmonic minor', vi: 'Thứ hòa thanh' },
    help: {
      en: 'Natural minor with the seventh note a half step higher, so it pulls home. A B C D E F G♯.',
      vi: 'Gam thứ tự nhiên với bậc bảy nâng nửa cung để hút về nốt chủ. A B C D E F G♯.',
    },
    keys: 'A3 B3 C4 D4 E4 F4 G#4 A4',
    home: 'A',
  },
  melodicMinor: {
    name: { en: 'Melodic minor', vi: 'Thứ giai điệu' },
    help: {
      en: 'Natural minor with the sixth and seventh notes a half step higher. A B C D E F♯ G♯.',
      vi: 'Gam thứ tự nhiên với bậc sáu và bậc bảy nâng nửa cung. A B C D E F♯ G♯.',
    },
    keys: 'A3 B3 C4 D4 E4 F#4 G#4 A4',
    home: 'A',
  },
  major: {
    name: { en: 'Major', vi: 'Trưởng' },
    help: {
      en: 'The brighter sound. The third note is 4 half steps above the first: C to E.',
      vi: 'Màu sắc sáng. Nốt thứ ba cao hơn nốt đầu 4 nửa cung: C đến E.',
    },
    keys: 'C4 E4 G4',
    home: 'C',
  },
  minor: {
    name: { en: 'Minor', vi: 'Thứ' },
    help: {
      en: 'The darker sound. The third note is 3 half steps above the first: C to E♭.',
      vi: 'Màu sắc tối hơn. Nốt thứ ba cao hơn nốt đầu 3 nửa cung: C đến E♭.',
    },
    keys: 'C4 Eb4 G4',
    home: 'C',
  },
  musicKey: {
    name: { en: 'Key', vi: 'Giọng' },
    help: {
      en: 'The family of notes a song uses, named after its home note. In G major, G is home. Not the same as a piano key.',
      vi: 'Gia đình nốt mà bài hát sử dụng, gọi tên theo nốt chủ. Ở giọng G trưởng, G là nốt chủ.',
    },
    keys: 'G3 A3 B3 C4 D4 E4 F#4 G4',
    home: 'G',
  },
  homeNote: {
    name: { en: 'Home note', vi: 'Nốt chủ' },
    help: {
      en: 'The note where the music feels finished. Also called the tonic. In C major it is C.',
      vi: 'Nốt mà nhạc dừng lại nghe trọn vẹn, như về đến nhà. Ở C trưởng, đó là C.',
    },
    keys: 'C4',
    home: 'C',
  },
  relativeKeys: {
    name: { en: 'Relative keys', vi: 'Giọng song song' },
    help: {
      en: 'A major and a minor key with the same notes but a different home. C major and A minor.',
      vi: 'Một giọng trưởng và một giọng thứ có cùng các nốt nhưng khác nốt chủ. C trưởng và A thứ.',
    },
  },
  interval: {
    name: { en: 'Interval', vi: 'Quãng' },
    help: {
      en: 'The distance between two notes. Count the letters, both ends included: C to E is C D E, a third.',
      vi: 'Khoảng cách giữa hai nốt. Đếm chữ cái, tính cả hai đầu: C đến E là C D E, quãng 3.',
    },
    keys: 'C4 E4',
    home: 'C',
  },
  second: {
    name: { en: 'Second', vi: 'Quãng 2' },
    help: {
      en: 'Two notes that are neighbors in the alphabet, like C and D.',
      vi: 'Hai nốt có chữ cái liền nhau, như C và D.',
    },
    keys: 'C4 D4',
    home: 'C',
  },
  third: {
    name: { en: 'Third', vi: 'Quãng 3' },
    help: {
      en: 'Three letters, both ends included: C D E. In a chord, “the third” is the note this far above the root. It decides major or minor.',
      vi: 'Ba chữ cái, tính cả hai đầu: C D E. Trong hợp âm, "nốt thứ ba" cao hơn nốt gốc chừng đó, và quyết định trưởng hay thứ.',
    },
    keys: 'C4 E4',
    home: 'C',
  },
  majorThird: {
    name: { en: 'Major third', vi: 'Quãng 3 trưởng' },
    help: {
      en: '4 half steps. C to E.',
      vi: '4 nửa cung. C đến E.',
    },
    keys: 'C4 E4',
    home: 'C',
  },
  minorThird: {
    name: { en: 'Minor third', vi: 'Quãng 3 thứ' },
    help: {
      en: '3 half steps. C to E♭.',
      vi: '3 nửa cung. C đến E♭.',
    },
    keys: 'C4 Eb4',
    home: 'C',
  },
  fourth: {
    name: { en: 'Fourth', vi: 'Quãng 4' },
    help: {
      en: 'Four letters, both ends included: C D E F. A perfect fourth is 5 half steps.',
      vi: 'Bốn chữ cái, tính cả hai đầu: C D E F. Quãng 4 đúng là 5 nửa cung.',
    },
    keys: 'C4 F4',
    home: 'C',
  },
  fifth: {
    name: { en: 'Fifth', vi: 'Quãng 5' },
    help: {
      en: 'Five letters, both ends included: C D E F G. A perfect fifth is 7 half steps. In a chord, “the fifth” is the note this far above the root.',
      vi: 'Năm chữ cái, tính cả hai đầu: C D E F G. Quãng 5 đúng là 7 nửa cung. Trong hợp âm, "nốt thứ năm" cao hơn nốt gốc chừng đó.',
    },
    keys: 'C4 G4',
    home: 'C',
  },
  sixth: {
    name: { en: 'Sixth', vi: 'Quãng 6' },
    help: {
      en: 'Six letters, both ends included: C D E F G A.',
      vi: 'Sáu chữ cái, tính cả hai đầu: C D E F G A.',
    },
    keys: 'C4 A4',
    home: 'C',
  },
  seventh: {
    name: { en: 'Seventh', vi: 'Quãng 7' },
    help: {
      en: 'Seven letters, both ends included: C to B. In a chord, “the seventh” is the note this far above the root.',
      vi: 'Bảy chữ cái, tính cả hai đầu: C đến B. Trong hợp âm, "nốt thứ bảy" cao hơn nốt gốc chừng đó.',
    },
    keys: 'C4 B4',
    home: 'C',
  },
  ninth: {
    name: { en: 'Ninth', vi: 'Nốt thứ chín' },
    help: {
      en: 'The second note of the scale, one octave higher. Above C it is D.',
      vi: 'Nốt thứ hai của gam, cao hơn một quãng 8. Trên C thì đó là D.',
    },
    keys: 'C4 D5',
    home: 'C',
  },
  majorInterval: {
    name: { en: 'Major interval', vi: 'Quãng trưởng' },
    help: {
      en: 'The larger size of a second, third, sixth or seventh. A minor one is a half step smaller.',
      vi: 'Loại rộng của quãng 2, 3, 6 hoặc 7. Quãng thứ nhỏ hơn nửa cung.',
    },
    keys: 'C4 D4 E4 A4 B4',
    home: 'C',
  },
  perfectInterval: {
    name: { en: 'Perfect interval', vi: 'Quãng đúng' },
    help: {
      en: 'The normal size of a fourth, fifth or octave. These have no major or minor version.',
      vi: 'Loại chuẩn của quãng 4, 5 và 8. Các quãng này không có loại trưởng hay thứ.',
    },
    keys: 'C4 F4 G4 C5',
    home: 'C',
  },
  tritone: {
    name: { en: 'Tritone', vi: 'Tritone (ba cung)' },
    help: {
      en: '6 half steps, exactly half an octave. Sounds restless. F to B.',
      vi: '6 nửa cung, đúng nửa quãng 8. Nghe bất an. F đến B.',
    },
    keys: 'F4 B4',
    home: 'F',
  },
} as const satisfies Record<string, Term>
