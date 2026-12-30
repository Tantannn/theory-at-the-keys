import type { Lesson } from '../types'

export const minorKeyChords: Lesson = {
  id: 'minor-key-chords',
  title: { en: 'The chords in a minor key', vi: 'Các hợp âm trong giọng thứ' },
  steps: [
    {
      id: 'a-chord-on-every-note-of-a-minor',
      kind: 'learn',
      title: { en: 'Build a [chord](chord) on every note of A [minor](minor)', vi: 'Dựng [hợp âm](chord) trên từng bậc của gam A [thứ](minor)' },
      text: {
        en: 'Take one, skip one, just like in a [major](major) [key](musicKey). Every minor key gives [i ii° III iv v VI VII](romanNumeral). The [home](homeNote) chord is now small: i, a minor chord.',
        vi: 'Lấy một nốt, bỏ qua một nốt, giống như khi xây dựng hợp âm trong [giọng](musicKey) [trưởng](major). Mỗi giọng thứ đều tạo ra các hợp âm [i ii° III iv v VI VII](romanNumeral). Hợp âm [chủ](homeNote) giờ đây là hợp âm thứ: i.',
      },
      music: 'A3+C4+E4 B3+D4+F4 C4+E4+G4 D4+F4+A4 E4+G4+B4 F4+A4+C5 G4+B4+D5',
      home: 'A',
    },
    {
      id: 'same-chords-as-the-relative-major',
      kind: 'learn',
      title: { en: 'The same seven [chords](chord) as C [major](major)', vi: 'Vẫn là bảy [hợp âm](chord) của C [trưởng](major)' },
      text: {
        en: 'A [minor](minor) and C major are [relatives](relativeKeys): same notes, so same chords. Only the [home](homeNote) changes, and the numbers with it. Am is [vi](romanNumeral) in C major but i in A minor. Learn the chords of one [key](musicKey) and you know those of its relative too.',
        vi: 'A [thứ](minor) và C trưởng là hai [giọng song song](relativeKeys): cùng các nốt, nên cùng các hợp âm. Chỉ có [nốt chủ](homeNote) thay đổi, và con số đổi theo. Am là [vi](romanNumeral) trong C trưởng nhưng là i trong A thứ. Học hợp âm của một [giọng](musicKey) là biết luôn hợp âm của giọng song song với nó.',
      },
      music: 'A3+C4+E4 D4+F4+A4 E4+G4+B4 A3+C4+E4',
      home: 'A',
    },
    {
      id: 'which-relative-is-home',
      kind: 'quiz',
      title: {
        en: 'A song has no [sharps](sharp) or [flats](flat), and it starts and ends on Am. Which [key](musicKey) is it most likely in?',
        vi: 'Một bài không có [dấu thăng](sharp) hay [giáng](flat), mở đầu và kết thúc bằng Am. Nhiều khả năng bài ở [giọng](musicKey) nào?',
      },
      answer: { en: 'A minor', vi: 'A thứ' },
      others: [{ en: 'C major', vi: 'C trưởng' }, { en: 'E minor', vi: 'E thứ' }],
      explain: {
        en: 'No sharps or flats fits both C [major](major) and A [minor](minor). The song rests on Am, so A is [home](homeNote).',
        vi: 'Không có dấu thăng hay giáng thì hợp với cả C [trưởng](major) lẫn A [thứ](minor). Bài kết ở Am, nên A là [nốt chủ](homeNote).',
      },
    },
    {
      id: 'play-iv-in-a-minor',
      kind: 'play',
      title: { en: 'Play the [iv](romanNumeral) [chord](chord) in the [key](musicKey) of A [minor](minor)', vi: 'Chơi [hợp âm](chord) [iv](romanNumeral) của [giọng](musicKey) A [thứ](minor)' },
      text: {
        en: 'Count up from A to the fourth note, then take one, skip one.',
        vi: 'Đếm lên từ A đến nốt thứ tư, rồi lấy một nốt, bỏ qua một nốt.',
      },
      want: 'D4+F4+A4',
      home: 'A',
      explain: { en: 'A B C D: iv is D minor, D F A.', vi: 'A B C D: iv là D thứ, D F A.' },
    },
    {
      id: 'why-v-often-becomes-major',
      kind: 'learn',
      title: { en: 'Why [v](romanNumeral) often becomes V', vi: 'Vì sao [v](romanNumeral) thường thành V' },
      text: {
        en: 'Hear Em go to Am, then E go to Am. Em pulls [home](homeNote) only gently. Raise its G to G♯, the [harmonic minor](harmonicMinor) note, and it becomes E [major](major): G♯ is a [half step](halfStep) below A and leans into it. That is why many [minor](minor) songs use V.',
        vi: 'Nghe Em về Am, rồi E về Am. Em chỉ kéo nhẹ về [hợp âm chủ](homeNote). Nâng G lên G♯, nốt của gam [thứ hòa thanh](harmonicMinor), nó thành E [trưởng](major): G♯ thấp hơn A [nửa cung](halfStep) nên bị hút lên A. Vì thế nhiều bài giọng [thứ](minor) dùng V.',
      },
      music: 'E4+G4+B4 A4+C5+E5 E4+G#4+B4 A4+C5+E5',
      home: 'A',
      tempoMs: 1300,
    },
    {
      id: 'which-note-turns-v-into-major-v',
      kind: 'quiz',
      title: {
        en: 'In A [minor](minor), which note changes when [v](romanNumeral) (Em) becomes V (E)?',
        vi: 'Trong giọng A [thứ](minor), nốt nào thay đổi khi chuyển từ [v](romanNumeral) (Em) sang V (E)?',
      },
      answer: { en: 'G becomes G♯', vi: 'G thành G♯' },
      others: [{ en: 'B becomes B♭', vi: 'B thành B♭' }, { en: 'E becomes E♭', vi: 'E thành E♭' }],
      explain: {
        en: 'E G B becomes E G♯ B. Only the middle note moves, up a [half step](halfStep).',
        vi: 'E G B thành E G♯ B. Chỉ nốt giữa di chuyển, lên [nửa cung](halfStep).',
      },
    },
    {
      id: 'the-minor-loop',
      kind: 'learn',
      title: { en: 'A [minor](minor) loop: Am F C G', vi: 'Tiến trình hợp âm giọng [thứ](minor): Am F C G' },
      text: {
        en: '[i VI III VII](romanNumeral), common in dramatic pop. Look up each number in the A minor scale: 1 is A, 6 is F, 3 is C, 7 is G. These are the [chords](chord) of I V vi IV in C, starting from Am.',
        vi: '[i VI III VII](romanNumeral), hay gặp trong nhạc pop kịch tính. Tra từng số trong gam A thứ: 1 là A, 6 là F, 3 là C, 7 là G. Đây chính là các [hợp âm](chord) của I V vi IV ở giọng C, nhưng bắt đầu từ Am.',
      },
      music: 'A3+C4+E4 F4+A4+C5 C4+E4+G4 G4+B4+D5',
      home: 'A',
    },
    {
      id: 'play-vi-in-a-minor',
      kind: 'play',
      title: { en: 'Play the [VI](romanNumeral) [chord](chord) in the [key](musicKey) of A [minor](minor)', vi: 'Chơi [hợp âm](chord) [VI](romanNumeral) của [giọng](musicKey) A [thứ](minor)' },
      text: {
        en: 'Find the sixth note of A minor. Capital letters mean [major](major).',
        vi: 'Tìm bậc 6 của gam A thứ. Chữ hoa nghĩa là [trưởng](major).',
      },
      want: 'F4+A4+C5',
      home: 'A',
      explain: {
        en: 'A B C D E F: VI is F major, F A C. The same chord is IV in C major.',
        vi: 'A B C D E F: VI là F trưởng, F A C. Cũng hợp âm này là IV trong C trưởng.',
      },
    },
  ],
}
