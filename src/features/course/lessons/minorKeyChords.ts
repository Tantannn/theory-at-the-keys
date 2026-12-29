import type { Lesson } from '../types'

export const minorKeyChords: Lesson = {
  id: 'minor-key-chords',
  title: { en: 'The chords in a minor key', vi: 'Các hợp âm trong giọng thứ' },
  steps: [
    {
      id: 'a-chord-on-every-note-of-a-minor',
      kind: 'learn',
      title: { en: 'Build a chord on every note of A minor', vi: 'Dựng hợp âm trên từng nốt của gam A thứ' },
      text: {
        en: 'Take one, skip one, just like in a major key. Every minor key gives i ii° III iv v VI VII. The home chord is now small: i, a minor chord.',
        vi: 'Lấy một nốt, bỏ một nốt, y như giọng trưởng. Giọng thứ nào cũng cho i ii° III iv v VI VII. Hợp âm nhà giờ viết chữ thường: i, một hợp âm thứ.',
      },
      music: 'A3+C4+E4 B3+D4+F4 C4+E4+G4 D4+F4+A4 E4+G4+B4 F4+A4+C5 G4+B4+D5',
      home: 'A',
    },
    {
      id: 'same-chords-as-the-relative-major',
      kind: 'learn',
      title: { en: 'The same seven chords as C major', vi: 'Vẫn là bảy hợp âm của C trưởng' },
      text: {
        en: 'A minor and C major are relatives: same notes, so same chords. Only the home changes, and the numbers with it. Am is vi in C major but i in A minor. Learn the chords of one key and you know those of its relative too.',
        vi: 'A thứ và C trưởng là hai giọng song song: cùng các nốt, nên cùng các hợp âm. Chỉ có nhà thay đổi, và con số đổi theo. Am là vi trong C trưởng nhưng là i trong A thứ. Học hợp âm của một giọng là biết luôn hợp âm của giọng song song với nó.',
      },
      music: 'A3+C4+E4 D4+F4+A4 E4+G4+B4 A3+C4+E4',
      home: 'A',
    },
    {
      id: 'which-relative-is-home',
      kind: 'quiz',
      title: {
        en: 'A song has no sharps or flats, and it starts and ends on Am. Which key is it most likely in?',
        vi: 'Một bài không có dấu thăng hay giáng, mở đầu và kết thúc bằng Am. Nhiều khả năng bài ở giọng nào?',
      },
      answer: { en: 'A minor', vi: 'A thứ' },
      others: [{ en: 'C major', vi: 'C trưởng' }, { en: 'E minor', vi: 'E thứ' }],
      explain: {
        en: 'No sharps or flats fits both C major and A minor. The song rests on Am, so A is home.',
        vi: 'Không có dấu thăng hay giáng thì hợp với cả C trưởng lẫn A thứ. Bài nghỉ ở Am, nên A là nhà.',
      },
    },
    {
      id: 'play-iv-in-a-minor',
      kind: 'play',
      title: { en: 'Play the iv chord in the key of A minor', vi: 'Chơi hợp âm iv của giọng A thứ' },
      text: {
        en: 'Count up from A to the fourth note, then take one, skip one.',
        vi: 'Đếm lên từ A đến nốt thứ tư, rồi lấy một nốt, bỏ một nốt.',
      },
      want: 'D4+F4+A4',
      home: 'A',
      explain: { en: 'A B C D: iv is D minor, D F A.', vi: 'A B C D: iv là D thứ, D F A.' },
    },
    {
      id: 'why-v-often-becomes-major',
      kind: 'learn',
      title: { en: 'Why v often becomes V', vi: 'Vì sao v thường thành V' },
      text: {
        en: 'Hear Em go to Am, then E go to Am. Em pulls home only gently. Raise its G to G♯, the harmonic minor note, and it becomes E major: G♯ is a half step below A and leans into it. That is why many minor songs use V.',
        vi: 'Nghe Em về Am, rồi E về Am. Em chỉ kéo về nhà nhẹ nhàng. Nâng G lên G♯, nốt của gam thứ hòa thanh, nó thành E trưởng: G♯ thấp hơn A nửa cung nên bị hút lên A. Vì thế nhiều bài giọng thứ dùng V.',
      },
      music: 'E4+G4+B4 A4+C5+E5 E4+G#4+B4 A4+C5+E5',
      home: 'A',
      tempoMs: 1300,
    },
    {
      id: 'which-note-turns-v-into-major-v',
      kind: 'quiz',
      title: {
        en: 'In A minor, which note changes when v (Em) becomes V (E)?',
        vi: 'Trong giọng A thứ, nốt nào thay đổi khi v (Em) thành V (E)?',
      },
      answer: { en: 'G becomes G♯', vi: 'G thành G♯' },
      others: [{ en: 'B becomes B♭', vi: 'B thành B♭' }, { en: 'E becomes E♭', vi: 'E thành E♭' }],
      explain: {
        en: 'E G B becomes E G♯ B. Only the middle note moves, up a half step.',
        vi: 'E G B thành E G♯ B. Chỉ nốt giữa di chuyển, lên nửa cung.',
      },
    },
    {
      id: 'the-minor-loop',
      kind: 'learn',
      title: { en: 'A minor loop: Am F C G', vi: 'Vòng hợp âm giọng thứ: Am F C G' },
      text: {
        en: 'i VI III VII, common in dramatic pop. Look up each number in the A minor scale: 1 is A, 6 is F, 3 is C, 7 is G. These are the chords of I V vi IV in C, starting from Am.',
        vi: 'i VI III VII, hay gặp trong nhạc pop kịch tính. Tra từng số trong gam A thứ: 1 là A, 6 là F, 3 là C, 7 là G. Đây chính là các hợp âm của I V vi IV ở giọng C, nhưng bắt đầu từ Am.',
      },
      music: 'A3+C4+E4 F4+A4+C5 C4+E4+G4 G4+B4+D5',
      home: 'A',
    },
    {
      id: 'play-vi-in-a-minor',
      kind: 'play',
      title: { en: 'Play the VI chord in the key of A minor', vi: 'Chơi hợp âm VI của giọng A thứ' },
      text: {
        en: 'Find the sixth note of A minor. Capital letters mean major.',
        vi: 'Tìm nốt thứ sáu của gam A thứ. Chữ hoa nghĩa là trưởng.',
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
