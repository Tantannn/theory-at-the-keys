import type { Lesson } from '../types'

export const chordsInAKey: Lesson = {
  id: 'key-chords',
  title: { en: 'The chords in a key', vi: 'Các hợp âm trong một giọng' },
  steps: [
    {
      id: 'a-key-is-a-family-of-notes',
      kind: 'learn',
      title: { en: 'A key is a family of notes', vi: 'Giọng là một gia đình nốt' },
      text: {
        en: '“C major” can mean two things. The C major chord is three notes: C E G. The key of C major is the home note C and all seven notes of its scale. Listen to the scale, then the chord.',
        vi: '“C trưởng” có thể chỉ hai thứ. Hợp âm C trưởng là ba nốt: C E G. Giọng C trưởng là nốt chủ C cùng cả bảy nốt trong gam của nó. Hãy nghe gam trước, rồi đến hợp âm.',
      },
      music: 'C4 D4 E4 F4 G4 A4 B4 C5 C4+E4+G4',
      home: 'C',
    },
    {
      id: 'take-one-skip-one',
      kind: 'learn',
      title: { en: 'Take one, skip one', vi: 'Lấy một nốt, bỏ một nốt' },
      text: {
        en: 'To build a chord from a key, start on any note of its scale and take every other note. Start on F, skip G, take A, skip B, take C. F A C is an F major chord, made only of notes from the key of C major.',
        vi: 'Để dựng hợp âm từ một giọng, bắt đầu ở nốt bất kỳ trong gam rồi cứ lấy một nốt, bỏ một nốt. Bắt đầu ở F, bỏ G, lấy A, bỏ B, lấy C. F A C là hợp âm F trưởng, chỉ gồm các nốt của giọng C trưởng.',
      },
      music: 'F4 A4 C5 F4+A4+C5',
      home: 'C',
    },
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
      id: 'why-some-are-major-some-minor',
      kind: 'learn',
      title: { en: 'Why some are major and some are minor', vi: 'Vì sao có hợp âm trưởng, có hợp âm thứ' },
      text: {
        en: 'The notes of a scale are not evenly spaced, so the chords come out different. C E G is 4 half steps, then 3: major. D F A is 3 half steps, then 4: minor. Only B D F is 3, then 3: diminished, tense and small.',
        vi: 'Các nốt trong gam không cách đều nhau, nên các hợp âm cũng khác nhau. C E G là 4 nửa cung, rồi 3: trưởng. D F A là 3 nửa cung, rồi 4: thứ. Chỉ B D F là 3, rồi 3: hợp âm giảm, nghe căng và hẹp.',
      },
      music: 'C4+E4+G4 D4+F4+A4 B4+D5+F5',
      home: 'C',
      tempoMs: 1300,
    },
    {
      id: 'play-the-chord-on-d-in-c-major',
      kind: 'play',
      title: { en: 'Play the chord built on D in the key of C major', vi: 'Chơi hợp âm dựng trên D trong giọng C trưởng' },
      text: { en: 'Start on D, then take one, skip one.', vi: 'Bắt đầu ở D, rồi cứ lấy một nốt, bỏ một nốt.' },
      want: 'D4+F4+A4',
      home: 'C',
      explain: {
        en: 'D F A is D minor. F is in the key of C major and F♯ is not, so this chord is minor.',
        vi: 'D F A là D thứ. Giọng C trưởng có F chứ không có F♯, nên hợp âm này là thứ.',
      },
    },
    {
      id: 'which-kind-is-the-chord-on-e',
      kind: 'quiz',
      title: {
        en: 'In the key of C major, the chord on E is E G B. Which kind is it?',
        vi: 'Trong giọng C trưởng, hợp âm trên E là E G B. Đó là loại hợp âm nào?',
      },
      answer: { en: 'Minor', vi: 'Thứ' },
      others: [{ en: 'Major', vi: 'Trưởng' }, { en: 'Diminished', vi: 'Giảm' }],
      explain: {
        en: 'E to G is 3 half steps and G to B is 4: minor.',
        vi: 'E đến G là 3 nửa cung, G đến B là 4: thứ.',
      },
    },
  ],
}
