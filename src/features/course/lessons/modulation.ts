import type { Lesson } from '../types'

export const modulation: Lesson = {
  id: 'modulation',
  title: { en: 'Changing key inside a song', vi: 'Chuyển giọng giữa bài' },
  steps: [
    {
      id: 'a-pivot-chord-belongs-to-both',
      kind: 'learn',
      title: { en: 'A pivot [chord](chord) belongs to both [keys](musicKey)', vi: '[Hợp âm](chord) chung thuộc về cả hai [giọng](musicKey)' },
      text: {
        en: 'C, Am, D7, G. Am is [vi](romanNumeral) in C and also ii in G. The ear accepts it as both, then D7 confirms the new [home](homeNote). This move is called [modulation](modulation).',
        vi: 'C, Am, D7, G. Am là [vi](romanNumeral) của C và cũng là ii của G. Tai chấp nhận cả hai vai trò, rồi D7 xác nhận [nốt chủ](homeNote) mới. Việc này gọi là [chuyển giọng](modulation).',
      },
      music: 'C4+E4+G4 A3+C4+E4 D4+F#4+A4+C5 G3+B3+D4',
      tempoMs: 1100,
    },
    {
      id: 'find-a-pivot',
      kind: 'quiz',
      title: { en: 'Which [chord](chord) fits in both C [major](major) and F major?', vi: '[Hợp âm](chord) nào có trong cả C [trưởng](major) và F trưởng?' },
      text: { en: 'F major has B♭ where C major has B.', vi: 'F trưởng có B♭ ở chỗ C trưởng có B.' },
      answer: { en: 'D minor', vi: 'D thứ' },
      others: [
        { en: 'E minor', vi: 'E thứ' },
        { en: 'G major', vi: 'G trưởng' },
      ],
      explain: { en: 'D F A has no B at all. It is [ii](romanNumeral) in C and vi in F.', vi: 'D F A không chứa B. Nó là [ii](romanNumeral) của C và vi của F.' },
    },
    {
      id: 'play-the-v-of-the-new-key',
      kind: 'play',
      title: { en: 'You are in C and want to reach A [minor](minor). Play its [V](romanNumeral)', vi: 'Bạn đang ở C và muốn sang A [thứ](minor). Chơi [V](romanNumeral) của nó' },
      text: { en: 'The V of the new [key](musicKey) is what opens the door.', vi: 'V của [giọng](musicKey) mới chính là chìa khóa mở cửa.' },
      want: 'E4+G#4+B4',
      home: 'E',
      explain: { en: 'E [major](major), with G♯ leading to A.', vi: 'E [trưởng](major), với G♯ dẫn lên A.' },
    },
    {
      id: 'direct-modulation',
      kind: 'learn',
      title: { en: 'Or just jump: the last chorus, one step up', vi: 'Hoặc nhảy luôn: điệp khúc cuối cao hơn một cung' },
      text: { en: '[I IV V I](romanNumeral) in C, then the same in D with no preparation. Pop songs use it to lift the final chorus.', vi: '[I IV V I](romanNumeral) ở giọng C, rồi y như vậy ở giọng D mà không chuẩn bị gì. Nhạc pop dùng cách này để đẩy cao điệp khúc cuối.' },
      music: 'C4+E4+G4 F4+A4+C5 G4+B4+D5 C4+E4+G4 D4+F#4+A4 G4+B4+D5 A4+C#5+E5 D4+F#4+A4',
      tempoMs: 750,
    },
    {
      id: 'common-tone-modulation',
      kind: 'learn',
      title: { en: 'Hold one note, move the others by [half steps](halfStep)', vi: 'Giữ một nốt, các nốt khác trượt [nửa cung](halfStep)' },
      text: { en: 'C to E [major](major): E stays, C slips down to B and G up to G♯. A far [key](musicKey) feels close. This is a chromatic [modulation](modulation).', vi: 'C sang E [trưởng](major): E đứng yên, C trượt xuống B và G trượt lên G♯. [Giọng](musicKey) xa bỗng thấy gần. Đây là [chuyển giọng](modulation) theo nửa cung.' },
      music: 'C4+E4+G4 B3+E4+G#4 F#4+A4+B4+D#5 E4+G#4+B4',
      tempoMs: 1200,
    },
    {
      id: 'did-the-key-change',
      kind: 'quiz',
      title: { en: 'Does this end in the [key](musicKey) where it began?', vi: 'Đoạn này có kết ở [giọng](musicKey) ban đầu không?' },
      ear: 'C4+E4+G4 F4+A4+C5 C4+E4+G4 C4+E4+G4+Bb4 F4+A4+C5',
      answer: { en: 'No, it moved to a new home', vi: 'Không, nó đã chuyển sang giọng mới' },
      others: [{ en: 'Yes, it came back home', vi: 'Có, nó đã quay về giọng ban đầu' }],
      explain: { en: 'It began in C. C7 pushed it over to F.', vi: 'Nó bắt đầu ở C. C7 đã đẩy nó sang F.' },
    },
  ],
}
