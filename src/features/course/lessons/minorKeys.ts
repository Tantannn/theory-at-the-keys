import type { Lesson } from '../types'

export const minorKeys: Lesson = {
  id: 'minor',
  title: { en: 'Minor scales and keys', vi: 'Gam thứ và giọng thứ' },
  steps: [
    {
      id: 'same-notes-new-home',
      kind: 'learn',
      title: { en: 'Same notes, new [home](homeNote)', vi: 'Cùng các nốt đó, [nốt chủ](homeNote) mới' },
      text: {
        en: 'Play the white keys from A to A. They are the notes of C [major](major), but A now feels like home. This is A [minor](minor).',
        vi: 'Chơi các phím trắng từ A đến A. Đó là các nốt của C [trưởng](major), nhưng giờ A tạo cảm giác như nốt chủ. Đây là A [thứ](minor).',
      },
      music: 'A3 B3 C4 D4 E4 F4 G4 A4',
      home: 'A',
      picture: { kind: 'ruler' },
      onGuitar: {
        text: {
          en: 'Play from A to A with no [sharps](sharp) or [flats](flat). They are the notes of C [major](major), but A now feels like home. This is A [minor](minor).',
          vi: 'Chơi từ A đến A, không [dấu thăng](sharp) hay [giáng](flat). Đó là các nốt của C [trưởng](major), nhưng giờ A tạo cảm giác như nốt chủ. Đây là A [thứ](minor).',
        },
      },
    },
    {
      id: 'the-minor-scale-pattern',
      kind: 'learn',
      title: { en: 'The [minor scale](minorScale) is a pattern too', vi: '[Gam thứ](minorScale) cũng là một công thức' },
      text: {
        en: 'Whole, half, whole, whole, half, whole, whole. It works from any note. This is the [natural minor](naturalMinor) [scale](scale).',
        vi: 'Một, nửa, một, một, nửa, một, một (cung). Công thức này dùng được từ mọi nốt. Đây là [gam](scale) [thứ tự nhiên](naturalMinor).',
      },
      music: 'A3 B3 C4 D4 E4 F4 G4 A4',
      home: 'A',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-a-minor-going-up',
      kind: 'play',
      title: { en: 'Play A [minor](minor), going up', vi: 'Chơi gam A [thứ](minor) đi lên' },
      text: { en: 'Eight notes, A to A, with no [sharps](sharp) or [flats](flat).', vi: 'Tám nốt, từ A đến A, không [dấu thăng](sharp) hay [giáng](flat).' },
      want: 'A3 B3 C4 D4 E4 F4 G4 A4',
      home: 'A',
      explain: { en: 'That is the sound of “minor”.', vi: 'Đó chính là màu sắc “thứ”.' },
    },
    {
      id: 'c-major-becomes-c-minor',
      kind: 'learn',
      title: { en: 'From C [major](major) to C [minor](minor)', vi: 'Từ C [trưởng](major) sang C [thứ](minor)' },
      text: {
        en: 'Keep the same [home](homeNote) and lower three notes by a [half step](halfStep): the [third](third), sixth and seventh. E, A and B become E♭, A♭ and B♭.',
        vi: 'Giữ nguyên [nốt chủ](homeNote) và hạ ba nốt xuống [nửa cung](halfStep): [bậc ba](third), bậc sáu và bậc bảy. E, A, B thành E♭, A♭, B♭.',
      },
      music: 'C4 D4 Eb4 F4 G4 Ab4 Bb4 C5',
      home: 'C',
      picture: { kind: 'ruler' },
    },
    {
      id: 'play-c-minor-going-up',
      kind: 'play',
      title: { en: 'Now play C [minor](minor)', vi: 'Giờ chơi gam C [thứ](minor)' },
      text: { en: 'C [major](major) with a lower [third](third), sixth and seventh.', vi: 'Gam C [trưởng](major) với [bậc ba](third), bậc sáu và bậc bảy hạ xuống.' },
      want: 'C4 D4 Eb4 F4 G4 Ab4 Bb4 C5',
      home: 'C',
      explain: { en: 'Same [home](homeNote) as C major, darker sound.', vi: 'Cùng [nốt chủ](homeNote) với C trưởng, màu sắc tối hơn.' },
    },
    {
      id: 'every-major-key-has-a-minor-partner',
      kind: 'learn',
      title: {
        en: 'Every [major](major) [key](musicKey) has a [minor](minor) partner',
        vi: 'Mỗi [giọng](musicKey) [trưởng](major) có một giọng [thứ](minor) đi cùng',
      },
      text: {
        en: 'It starts on the sixth note of the [major scale](majorScale). C major and A minor share a [key signature](keySignature). They are called [relatives](relativeKeys).',
        vi: 'Nó bắt đầu từ nốt thứ sáu của [gam trưởng](majorScale). C trưởng và A thứ có chung [hóa biểu](keySignature). Chúng được gọi là hai [giọng song song](relativeKeys).',
      },
      music: 'C4+E4+G4 A3+C4+E4',
    },
    {
      id: 'what-is-the-relative-minor-of-g',
      kind: 'quiz',
      title: {
        en: 'What is the [relative minor](relativeKeys) of G [major](major)?',
        vi: '[Giọng thứ song song](relativeKeys) của G [trưởng](major) là gì?',
      },
      text: { en: 'Count to the sixth note: G A B C D …', vi: 'Đếm đến nốt thứ sáu: G A B C D …' },
      answer: { en: 'E minor', vi: 'E thứ' },
      others: [{ en: 'D minor', vi: 'D thứ' }, { en: 'G minor', vi: 'G thứ' }],
      explain: { en: 'The sixth note of G major is E.', vi: 'Nốt thứ sáu của gam G trưởng là E.' },
    },
  ],
}
