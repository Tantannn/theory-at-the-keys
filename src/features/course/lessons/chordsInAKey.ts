import type { Lesson } from '../types'

export const chordsInAKey: Lesson = {
  id: 'key-chords',
  title: { en: 'The chords in a key', vi: 'Các hợp âm trong một giọng' },
  steps: [
    {
      id: 'build-a-chord-on-every-note-of',
      kind: 'learn',
      title: { en: 'Build a chord on every note of the scale', vi: 'Dựng hợp âm trên từng nốt của gam' },
      text: {
        en: 'Use only notes from C major. You get seven chords, and they already sound like a family.',
        vi: 'Chỉ dùng các nốt của gam C trưởng. Bạn được bảy hợp âm, và chúng nghe đã như một gia đình.',
      },
      music: 'C4+E4+G4 D4+F4+A4 E4+G4+B4 F4+A4+C5 G4+B4+D5 A4+C5+E5 B4+D5+F5',
      home: 'C',
    },
    {
      id: 'musicians-number-them',
      kind: 'learn',
      title: { en: 'Musicians number them', vi: 'Nhạc sĩ đánh số chúng' },
      text: {
        en: 'I ii iii IV V vi vii°. Capitals are major and small letters are minor. The seventh is diminished: two minor thirds, tense and small.',
        vi: 'I ii iii IV V vi vii°. Chữ số La Mã hoa là trưởng, chữ thường là thứ. Hợp âm bậc bảy là hợp âm giảm: hai quãng 3 thứ chồng lên nhau, nghe căng và hẹp.',
      },
      music: 'C4+E4+G4 F4+A4+C5 G4+B4+D5',
      home: 'C',
    },
    {
      id: 'in-a-major-key-which-chords-are',
      kind: 'quiz',
      title: {
        en: 'In a major key, which chords are major?',
        vi: 'Trong giọng trưởng, những hợp âm nào là trưởng?',
      },
      answer: { en: 'I, IV and V', vi: 'I, IV và V' },
      others: [{ en: 'I, ii and iii', vi: 'I, ii và iii' }, { en: 'All of them', vi: 'Tất cả' }],
      explain: {
        en: 'I, IV and V are major in every major key. ii, iii and vi are minor.',
        vi: 'I, IV và V là trưởng trong mọi giọng trưởng. ii, iii và vi là thứ.',
      },
    },
    {
      id: 'play-the-iv-chord-in-c-major',
      kind: 'play',
      title: { en: 'Play the IV chord in C major', vi: 'Chơi hợp âm IV của giọng C trưởng' },
      text: {
        en: 'Count up the scale to the fourth note. Build from there.',
        vi: 'Đếm lên gam đến nốt thứ tư. Dựng hợp âm từ đó.',
      },
      want: 'F4+A4+C5',
      home: 'F',
      explain: { en: 'IV in C is F major.', vi: 'IV của C là F trưởng.' },
    },
    {
      id: 'play-the-v-chord-in-g-major',
      kind: 'play',
      title: { en: 'Play the V chord in G major', vi: 'Chơi hợp âm V của giọng G trưởng' },
      text: { en: 'G major has one sharp: F♯.', vi: 'G trưởng có một dấu thăng: F♯.' },
      want: 'D4+F#4+A4',
      home: 'D',
      explain: {
        en: 'V in G is D major. The F♯ comes from the key.',
        vi: 'V của G là D trưởng. Nốt F♯ đến từ giọng G.',
      },
    },
    {
      id: 'what-is-the-ii-chord-in-g',
      kind: 'quiz',
      title: { en: 'What is the ii chord in G major?', vi: 'Hợp âm ii của giọng G trưởng là gì?' },
      answer: { en: 'A minor', vi: 'A thứ' },
      others: [{ en: 'A major', vi: 'A trưởng' }, { en: 'B minor', vi: 'B thứ' }],
      explain: {
        en: 'The second note of G major is A, and ii is always minor.',
        vi: 'Nốt thứ hai của gam G trưởng là A, và ii luôn là thứ.',
      },
    },
  ],
}
