import type { Lesson } from '../types'

export const chordsInAKey: Lesson = {
  id: 'key-chords',
  title: { en: 'The chords in a key', vi: 'Các hợp âm trong một giọng' },
  steps: [
    {
      id: 'a-key-is-a-family-of-notes',
      kind: 'learn',
      title: { en: 'A [key](musicKey) is a family of notes', vi: '[Giọng](musicKey) là một gia đình nốt' },
      text: {
        en: '“C [major](major)” can mean two things. The C major [chord](chord) is three notes: C E G. The key of C major is the [home note](homeNote) C and all seven notes of its [scale](scale). Listen to the scale, then the chord.',
        vi: '“C [trưởng](major)” có thể chỉ hai thứ. [Hợp âm](chord) C trưởng là ba nốt: C E G. Giọng C trưởng là [nốt chủ](homeNote) C cùng cả bảy nốt trong [gam](scale) của nó. Hãy nghe gam trước, rồi đến hợp âm.',
      },
      music: 'C4 D4 E4 F4 G4 A4 B4 C5 C4+E4+G4',
      home: 'C',
    },
    {
      id: 'take-one-skip-one',
      kind: 'learn',
      title: { en: 'Take one, skip one', vi: 'Lấy một nốt, bỏ qua một nốt' },
      text: {
        en: 'To build a [chord](chord) from a [key](musicKey), start on any note of its [scale](scale) and take every other note. Start on F, skip G, take A, skip B, take C. F A C is an F [major](major) chord, made only of notes from the key of C major.',
        vi: 'Để dựng [hợp âm](chord) từ một [giọng](musicKey), bắt đầu ở nốt bất kỳ trong [gam](scale) rồi cứ lấy một nốt, bỏ qua một nốt. Bắt đầu ở F, bỏ qua G, lấy A, bỏ qua B, lấy C. F A C là hợp âm F [trưởng](major), chỉ gồm các nốt của giọng C trưởng.',
      },
      music: 'F4 A4 C5 F4+A4+C5',
      home: 'C',
    },
    {
      id: 'build-a-chord-on-every-note-of',
      kind: 'learn',
      title: { en: 'Build a [chord](chord) on every note of the [scale](scale)', vi: 'Dựng [hợp âm](chord) trên từng bậc của [gam](scale)' },
      text: {
        en: 'Use only notes from C [major](major). You get seven chords, and they already sound like a family.',
        vi: 'Chỉ dùng các nốt của gam C [trưởng](major). Bạn được bảy hợp âm, và chúng nghe hợp nhau như một gia đình.',
      },
      music: 'C4+E4+G4 D4+F4+A4 E4+G4+B4 F4+A4+C5 G4+B4+D5 A4+C5+E5 B4+D5+F5',
      home: 'C',
    },
    {
      id: 'why-some-are-major-some-minor',
      kind: 'learn',
      title: { en: 'Why some are [major](major) and some are [minor](minor)', vi: 'Vì sao có hợp âm [trưởng](major), có hợp âm [thứ](minor)' },
      text: {
        en: 'The notes of a [scale](scale) are not evenly spaced, so the [chords](chord) come out different. C E G is 4 [half steps](halfStep), then 3: major. D F A is 3 half steps, then 4: minor. Only B D F is 3, then 3: [diminished](diminished), tense and small.',
        vi: 'Các nốt trong [gam](scale) không cách đều nhau, nên các [hợp âm](chord) cũng khác nhau. C E G là 4 [nửa cung](halfStep), rồi 3: trưởng. D F A là 3 nửa cung, rồi 4: thứ. Chỉ B D F là 3, rồi 3: hợp âm [giảm](diminished), nghe căng và hẹp.',
      },
      music: 'C4+E4+G4 D4+F4+A4 B4+D5+F5',
      home: 'C',
      tempoMs: 1300,
    },
    {
      id: 'play-the-chord-on-d-in-c-major',
      kind: 'play',
      title: { en: 'Play the [chord](chord) built on D in the [key](musicKey) of C [major](major)', vi: 'Chơi [hợp âm](chord) dựng trên D trong [giọng](musicKey) C [trưởng](major)' },
      text: { en: 'Start on D, then take one, skip one.', vi: 'Bắt đầu ở D, rồi cứ lấy một nốt, bỏ qua một nốt.' },
      want: 'D4+F4+A4',
      home: 'C',
      explain: {
        en: 'D F A is D [minor](minor). F is in the key of C major and F♯ is not, so this chord is minor.',
        vi: 'D F A là D [thứ](minor). Giọng C trưởng có F chứ không có F♯, nên hợp âm này là thứ.',
      },
    },
    {
      id: 'which-kind-is-the-chord-on-e',
      kind: 'quiz',
      title: {
        en: 'In the [key](musicKey) of C [major](major), the [chord](chord) on E is E G B. Which kind is it?',
        vi: 'Trong [giọng](musicKey) C [trưởng](major), [hợp âm](chord) trên E là E G B. Đó là loại hợp âm nào?',
      },
      answer: { en: 'Minor', vi: 'Thứ' },
      others: [{ en: 'Major', vi: 'Trưởng' }, { en: 'Diminished', vi: 'Giảm' }],
      explain: {
        en: 'E to G is 3 [half steps](halfStep) and G to B is 4: [minor](minor).',
        vi: 'E đến G là 3 [nửa cung](halfStep), G đến B là 4: [thứ](minor).',
      },
    },
  ],
}
