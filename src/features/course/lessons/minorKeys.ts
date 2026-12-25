import type { Lesson } from '../types'

export const minorKeys: Lesson = {
  id: 'minor',
  title: { en: 'Minor scales and keys', vi: 'Gam thứ và giọng thứ' },
  steps: [
    {
      id: 'same-notes-new-home',
      kind: 'learn',
      title: { en: 'Same notes, new home', vi: 'Vẫn các nốt đó, ngôi nhà mới' },
      text: {
        en: 'Play the white keys from A to A. They are the notes of C major, but A now feels like home. This is A minor.',
        vi: 'Chơi các phím trắng từ A đến A. Đó là các nốt của C trưởng, nhưng giờ A nghe như nhà. Đây là A thứ.',
      },
      music: 'A3 B3 C4 D4 E4 F4 G4 A4',
      home: 'A',
      picture: { kind: 'ruler' },
      onGuitar: {
        text: {
          en: 'Play from A to A with no sharps or flats. They are the notes of C major, but A now feels like home. This is A minor.',
          vi: 'Chơi từ A đến A, không dấu thăng hay giáng. Đó là các nốt của C trưởng, nhưng giờ A nghe như nhà. Đây là A thứ.',
        },
      },
    },
    {
      id: 'the-minor-scale-pattern',
      kind: 'learn',
      title: { en: 'The minor scale is a pattern too', vi: 'Gam thứ cũng là một công thức' },
      text: {
        en: 'Whole, half, whole, whole, half, whole, whole. It works from any note. This is the natural minor scale.',
        vi: 'Một, nửa, một, một, nửa, một, một (cung). Công thức này dùng được từ mọi nốt. Đây là gam thứ tự nhiên.',
      },
      music: 'A3 B3 C4 D4 E4 F4 G4 A4',
      home: 'A',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-a-minor-going-up',
      kind: 'play',
      title: { en: 'Play A minor, going up', vi: 'Chơi gam A thứ đi lên' },
      text: { en: 'Eight notes, A to A, with no sharps or flats.', vi: 'Tám nốt, từ A đến A, không dấu thăng hay giáng.' },
      want: 'A3 B3 C4 D4 E4 F4 G4 A4',
      home: 'A',
      explain: { en: 'That is the sound of “minor”.', vi: 'Đó chính là màu sắc “thứ”.' },
    },
    {
      id: 'c-major-becomes-c-minor',
      kind: 'learn',
      title: { en: 'From C major to C minor', vi: 'Từ C trưởng sang C thứ' },
      text: {
        en: 'Keep the same home and lower three notes by a half step: the third, sixth and seventh. E, A and B become E♭, A♭ and B♭.',
        vi: 'Giữ nguyên nốt chủ và hạ ba nốt xuống nửa cung: nốt thứ ba, thứ sáu và thứ bảy. E, A, B thành E♭, A♭, B♭.',
      },
      music: 'C4 D4 Eb4 F4 G4 Ab4 Bb4 C5',
      home: 'C',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-c-minor-going-up',
      kind: 'play',
      title: { en: 'Now play C minor', vi: 'Giờ chơi gam C thứ' },
      text: { en: 'C major with a lower third, sixth and seventh.', vi: 'Gam C trưởng với nốt thứ ba, sáu và bảy hạ xuống.' },
      want: 'C4 D4 Eb4 F4 G4 Ab4 Bb4 C5',
      home: 'C',
      explain: { en: 'Same home as C major, darker sound.', vi: 'Cùng nốt chủ với C trưởng, màu sắc tối hơn.' },
    },
    {
      id: 'every-major-key-has-a-minor-partner',
      kind: 'learn',
      title: {
        en: 'Every major key has a minor partner',
        vi: 'Mỗi giọng trưởng có một giọng thứ đi cùng',
      },
      text: {
        en: 'It starts on the sixth note of the major scale. C major and A minor share a key signature. They are called relatives.',
        vi: 'Nó bắt đầu từ nốt thứ sáu của gam trưởng. C trưởng và A thứ có chung hóa biểu. Chúng được gọi là hai giọng song song.',
      },
      music: 'C4+E4+G4 A3+C4+E4',
    },
    {
      id: 'what-is-the-relative-minor-of-g',
      kind: 'quiz',
      title: {
        en: 'What is the relative minor of G major?',
        vi: 'Giọng thứ song song của G trưởng là gì?',
      },
      text: { en: 'Count to the sixth note: G A B C D …', vi: 'Đếm đến nốt thứ sáu: G A B C D …' },
      answer: { en: 'E minor', vi: 'E thứ' },
      others: [{ en: 'D minor', vi: 'D thứ' }, { en: 'G minor', vi: 'G thứ' }],
      explain: { en: 'The sixth note of G major is E.', vi: 'Nốt thứ sáu của gam G trưởng là E.' },
    },
    {
      id: 'minor-often-borrows-a-stronger-pull',
      kind: 'learn',
      title: { en: 'Minor often borrows a stronger pull', vi: 'Giọng thứ hay mượn một lực hút mạnh hơn' },
      text: {
        en: 'Raising the seventh note, G to G♯, puts a half step below home. The V chord turns major and pulls harder. This is harmonic minor.',
        vi: 'Nâng nốt thứ bảy, từ G lên G♯, để có một nốt thấp hơn nốt chủ nửa cung. Hợp âm V thành trưởng và hút mạnh hơn. Đây là gam thứ hòa thanh.',
      },
      music: 'A3 B3 C4 D4 E4 F4 G#4 A4',
      home: 'A',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-v-in-a-minor-with-the',
      kind: 'play',
      title: { en: 'Play V in A minor, with the raised note', vi: 'Chơi V của A thứ, với nốt đã nâng' },
      text: { en: 'Build a major chord on E.', vi: 'Dựng hợp âm trưởng trên E.' },
      want: 'E4+G#4+B4',
      home: 'E',
      explain: { en: 'E G♯ B. The G♯ leans up to A.', vi: 'E G♯ B. Nốt G♯ bị hút lên A.' },
    },
  ],
}
