import type { Lesson } from '../types'

export const colorChords: Lesson = {
  id: 'color-chords',
  title: { en: 'Passing, Neapolitan and augmented sixth chords', vi: 'Hợp âm lướt, Napoli và quãng 6 tăng' },
  steps: [
    {
      id: 'passing-diminished',
      kind: 'learn',
      title: { en: 'A [diminished seventh](diminishedSeventh) fills the gap between two [chords](chord)', vi: '[Hợp âm](chord) [giảm bảy](diminishedSeventh) lấp khoảng trống giữa hai hợp âm' },
      text: {
        en: 'C and Dm are a [whole step](wholeStep) apart. C♯°7 slips in between, so the [bass](bass) climbs C, C♯, D.',
        vi: 'C và Dm cách nhau [một cung](wholeStep). C♯°7 nằm xen giữa, giúp [bè trầm](bass) di chuyển theo từng nửa cung: C, C♯, D.',
      },
      music: 'C4+E4+G4 C#4+E4+G4+Bb4 D4+F4+A4',
      tempoMs: 1100,
    },
    {
      id: 'play-the-passing-chord',
      kind: 'play',
      title: { en: 'Play the passing [chord](chord) between F and G: F♯°7', vi: 'Chơi [hợp âm](chord) lướt giữa F và G: F♯°7' },
      text: { en: 'Stack [minor thirds](minorThird) from F♯: every step is 3 [half steps](halfStep).', vi: 'Chồng các [quãng 3 thứ](minorThird) từ F♯: mỗi bước 3 [nửa cung](halfStep).' },
      want: 'F#4+A4+C5+Eb5',
      home: 'F#',
      explain: { en: 'F♯ A C E♭. Every note leans into a neighbor.', vi: 'F♯ A C E♭. Nốt nào cũng muốn trượt sang nốt bên cạnh.' },
    },
    {
      id: 'neapolitan',
      kind: 'learn',
      title: { en: '[Neapolitan](neapolitan): a [major](major) [chord](chord) a [half step](halfStep) above [home](homeNote)', vi: '[Napoli](neapolitan): [hợp âm](chord) [trưởng](major) cao hơn [nốt chủ](homeNote) [nửa cung](halfStep)' },
      text: {
        en: 'In C [minor](minor) that is D♭ major, usually with F at the bottom. It stands where [iv](romanNumeral) or ii would, just before V, and sounds dark and grand.',
        vi: 'Ở C [thứ](minor) đó là D♭ trưởng, thường để F ở dưới cùng. Nó đứng ở chỗ của [iv](romanNumeral) hoặc ii, ngay trước V, nghe tối và trang trọng.',
      },
      music: 'C4+Eb4+G4 F3+Ab3+Db4 G3+B3+D4 G3+C4+Eb4',
      tempoMs: 1200,
    },
    {
      id: 'which-chord-is-neapolitan',
      kind: 'quiz',
      title: { en: 'What is the [Neapolitan](neapolitan) [chord](chord) in A [minor](minor)?', vi: '[Hợp âm](chord) [Napoli](neapolitan) của A [thứ](minor) là gì?' },
      answer: { en: 'B♭ major', vi: 'B♭ trưởng' },
      others: [
        { en: 'B diminished', vi: 'B giảm' },
        { en: 'G major', vi: 'G trưởng' },
      ],
      explain: { en: 'One [half step](halfStep) above A, and [major](major).', vi: 'Cao hơn A [nửa cung](halfStep), và là [trưởng](major).' },
    },
    {
      id: 'augmented-sixth',
      kind: 'learn',
      title: { en: '[Augmented](augmented) [sixth](sixth): two notes squeeze outward into [V](romanNumeral)', vi: '[Quãng 6](sixth) [tăng](augmented): hai nốt mở ra hai phía để về [V](romanNumeral)' },
      text: {
        en: 'In C [minor](minor): A♭ at the bottom, F♯ at the top. A♭ falls to G and F♯ rises to G. Hear the pull from both sides.',
        vi: 'Ở C [thứ](minor): A♭ ở dưới cùng, F♯ ở trên cùng. A♭ xuống G, F♯ lên G. Hãy nghe lực hút từ cả hai phía.',
      },
      music: 'Ab3+C4+F#4 G3+B3+D4+G4 C4+Eb4+G4',
      tempoMs: 1300,
    },
    {
      id: 'why-not-call-it-a-flat-seven',
      kind: 'quiz',
      title: { en: 'A♭ C E♭ F♯ sounds just like A♭7. Why write F♯ and not G♭?', vi: 'A♭ C E♭ F♯ nghe y hệt A♭7. Sao viết F♯ mà không viết G♭?' },
      ear: 'Ab3+C4+Eb4+F#4 G3+C4+Eb4+G4 G3+B3+D4+G4',
      answer: { en: 'Because it moves up to G', vi: 'Vì nó đi lên G' },
      others: [
        { en: 'Because F♯ sounds higher', vi: 'Vì F♯ nghe cao hơn' },
        { en: 'Because flats are not allowed', vi: 'Vì không được dùng dấu giáng' },
      ],
      explain: { en: 'Spelling shows direction: [sharps](sharp) lead up, [flats](flat) lead down.', vi: 'Cách viết cho biết hướng đi: [thăng](sharp) dẫn lên, [giáng](flat) dẫn xuống.' },
    },
  ],
}
