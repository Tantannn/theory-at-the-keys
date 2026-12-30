import type { Lesson } from '../types'

export const realSong: Lesson = {
  id: 'use-it',
  title: { en: 'Use it on a real song', vi: 'Áp dụng vào bài hát thật' },
  steps: [
    {
      id: 'find-the-key-from-the-chords',
      kind: 'learn',
      title: { en: 'Find the [key](musicKey) from the [chords](chord)', vi: 'Tìm [giọng](musicKey) từ các [hợp âm](chord)' },
      text: {
        en: 'A song uses G, D, Em and C. All four belong to G [major](major): [I](romanNumeral), V, vi, IV. The last chord is often [home](homeNote) too.',
        vi: 'Một bài dùng G, D, Em và C. Cả bốn đều thuộc giọng G [trưởng](major): [I](romanNumeral), V, vi, IV. Hợp âm cuối bài cũng thường là [hợp âm chủ](homeNote).',
      },
      music: 'G3+B3+D4 D4+F#4+A4 E4+G4+B4 C4+E4+G4',
      home: 'G',
      tempoMs: 900,
    },
    {
      id: 'a-song-uses-d-g-a-and',
      kind: 'quiz',
      title: {
        en: 'A song uses D, G, A and Bm. What [key](musicKey) is it in?',
        vi: 'Một bài dùng D, G, A và Bm. Bài đó ở [giọng](musicKey) nào?',
      },
      answer: { en: 'D major', vi: 'D trưởng' },
      others: [{ en: 'G major', vi: 'G trưởng' }, { en: 'A major', vi: 'A trưởng' }],
      explain: {
        en: 'In D: D is [I](romanNumeral), G is IV, A is V, Bm is vi. The [chord](chord) A has a C♯, which G [major](major) lacks. The chord G has a plain G, but A major uses G♯.',
        vi: 'Ở giọng D: D là [I](romanNumeral), G là IV, A là V, Bm là vi. [Hợp âm](chord) A có C♯, mà G [trưởng](major) không có nốt này. Hợp âm G dùng G thường, còn A trưởng dùng G♯.',
      },
    },
    {
      id: 'numbers-let-you-change-key',
      kind: 'learn',
      title: { en: 'Numbers let you change [key](musicKey)', vi: 'Có số bậc là đổi được [giọng](musicKey)' },
      text: {
        en: '[I V vi IV](romanNumeral) is C G Am F in C. In F it is F C Dm B♭. The song is the same, only higher or lower. This is transposing.',
        vi: '[I V vi IV](romanNumeral) ở giọng C là C G Am F. Ở giọng F là F C Dm B♭. Bài hát vẫn thế, chỉ cao hơn hoặc thấp hơn. Đó là dịch giọng.',
      },
      music: 'C4+E4+G4 G4+B4+D5 A4+C5+E5 F4+A4+C5 F4+A4+C5 C4+E4+G4 D4+F4+A4 Bb4+D5+F5',
      tempoMs: 700,
    },
    {
      id: 'move-c-f-g-up-to-d',
      kind: 'quiz',
      title: {
        en: 'Move C, F, G up to D [major](major). What do you play?',
        vi: 'Chuyển C, F, G lên giọng D [trưởng](major). Bạn chơi gì?',
      },
      text: { en: 'They are [I](romanNumeral), IV and V.', vi: 'Chúng là [I](romanNumeral), IV và V.' },
      answer: 'D, G, A',
      others: ['D, F, G', 'D, G, B'],
      explain: { en: 'I, IV and V in D are D, G and A.', vi: 'I, IV và V của D là D, G và A.' },
    },
    {
      id: 'play-v-in-d-major',
      kind: 'play',
      title: { en: 'Play [V](romanNumeral) in D [major](major)', vi: 'Chơi [V](romanNumeral) của giọng D [trưởng](major)' },
      text: { en: 'D major has F♯ and C♯.', vi: 'D trưởng có F♯ và C♯.' },
      want: 'A4+C#5+E5',
      home: 'A',
      explain: {
        en: 'A C♯ E. You can now do this in any [key](musicKey).',
        vi: 'A C♯ E. Giờ bạn làm được ở mọi [giọng](musicKey).',
      },
    },
    {
      id: 'now-take-a-song-you-already-play',
      kind: 'learn',
      title: { en: 'Now take a song you already play', vi: 'Giờ lấy một bài bạn đã biết chơi' },
      text: {
        en: 'Write down its [chords](chord). Open Explore, pick a [key](musicKey), and look for the one that contains them all. Number them. Then try the song in another key.',
        vi: 'Viết ra các [hợp âm](chord) của bài. Mở trang Khám phá, chọn một [giọng](musicKey), tìm giọng chứa đủ các hợp âm đó. Đánh số chúng. Rồi thử chơi bài đó ở giọng khác.',
      },
      music: 'C4+E4+G4 G4+B4+D5 A4+C5+E5 F4+A4+C5 C4+E4+G4',
      home: 'C',
    },
  ],
}
