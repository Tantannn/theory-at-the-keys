import type { Lesson } from '../types'

export const intervalQuality: Lesson = {
  id: 'interval-quality',
  title: { en: 'Naming every interval', vi: 'Gọi tên mọi quãng' },
  steps: [
    {
      id: 'major-ones-and-perfect-ones',
      kind: 'learn',
      title: { en: 'From [home](homeNote), the [major scale](majorScale) gives major and [perfect](perfectInterval) intervals', vi: 'Tính từ [nốt chủ](homeNote), [gam trưởng](majorScale) tạo ra quãng trưởng và [quãng đúng](perfectInterval)' },
      text: {
        en: 'From C: the second, third, sixth and seventh are [major](major). The [fourth](fourth), fifth and octave are perfect.',
        vi: 'Tính từ C: quãng 2, 3, 6 và 7 là [trưởng](major). [Quãng 4](fourth), 5 và 8 là đúng.',
      },
      music: 'C4+D4 C4+E4 C4+F4 C4+G4 C4+A4 C4+B4 C4+C5',
      home: 'C',
      tempoMs: 900,
    },
    {
      id: 'lower-a-major-one-to-get-minor',
      kind: 'learn',
      title: { en: 'Shrink a [major interval](majorInterval) by a [half step](halfStep): [minor](minor)', vi: 'Thu [quãng trưởng](majorInterval) lại [nửa cung](halfStep): thành [thứ](minor)' },
      text: {
        en: '[Major](major) [sixth](sixth) C to A is 9 half steps. Minor sixth C to A♭ is 8. The same goes for seconds, thirds and sevenths.',
        vi: '[Quãng 6](sixth) [trưởng](major) C đến A là 9 nửa cung. Quãng 6 thứ C đến A♭ là 8. Quãng 2, 3 và 7 cũng vậy.',
      },
      music: 'C4+A4 C4+Ab4 C4+B4 C4+Bb4',
      home: 'C',
      tempoMs: 1100,
    },
    {
      id: 'augmented-and-diminished',
      kind: 'learn',
      title: { en: 'Stretch or shrink a [perfect](perfectInterval) one: [augmented](augmented) or [diminished](diminished)', vi: 'Nới hoặc thu [quãng đúng](perfectInterval): thành [tăng](augmented) hoặc [giảm](diminished)' },
      text: {
        en: 'F to B is an augmented [fourth](fourth). B to F is a diminished [fifth](fifth). Both are 6 [half steps](halfStep), half an [octave](octave), and sound restless. This distance is the [tritone](tritone).',
        vi: 'F đến B là [quãng 4](fourth) tăng. B đến F là [quãng 5](fifth) giảm. Cả hai đều 6 [nửa cung](halfStep), đúng nửa [quãng 8](octave), và nghe bất ổn. Khoảng cách này gọi là [tritone](tritone) (quãng ba cung).',
      },
      music: 'F4+B4 B3+F4',
      tempoMs: 1200,
    },
    {
      id: 'play-a-minor-seventh-up-from-d',
      kind: 'play',
      title: { en: 'Play D, then a [minor](minor) [seventh](seventh) above it', vi: 'Chơi D, rồi nốt cao hơn một [quãng 7](seventh) [thứ](minor)' },
      text: { en: 'Seven letters up, one [half step](halfStep) less than [major](major): 10 half steps.', vi: 'Lên bảy chữ cái, nhỏ hơn quãng 7 [trưởng](major) [nửa cung](halfStep): 10 nửa cung.' },
      want: 'D4 C5',
      home: 'D',
      explain: { en: 'D to C is 10 half steps, a minor seventh.', vi: 'D đến C là 10 nửa cung, quãng 7 thứ.' },
    },
    {
      id: 'name-g-to-e',
      kind: 'quiz',
      title: { en: 'G up to E is 9 [half steps](halfStep). What is it called?', vi: 'G lên E là 9 [nửa cung](halfStep). Gọi là quãng gì?' },
      text: { en: 'Count the letters first: G A B C D E.', vi: 'Đếm chữ cái trước: G A B C D E.' },
      answer: { en: 'Major sixth', vi: 'Quãng 6 trưởng' },
      others: [
        { en: 'Minor sixth', vi: 'Quãng 6 thứ' },
        { en: 'Perfect fifth', vi: 'Quãng 5 đúng' },
      ],
      explain: { en: 'Six letters make a [sixth](sixth), and 9 half steps make it [major](major).', vi: 'Sáu chữ cái là [quãng 6](sixth), và 9 nửa cung là [trưởng](major).' },
    },
    {
      id: 'turn-an-interval-over',
      kind: 'quiz',
      title: { en: 'Turn a [third](third) upside down and you get a …', vi: 'Lật ngược một [quãng 3](third) thì được …' },
      text: { en: 'C up to E is a third. Now go from E up to the next C.', vi: 'C lên E là quãng 3. Giờ đi từ E lên C kế tiếp.' },
      answer: { en: 'Sixth', vi: 'Quãng 6' },
      others: [
        { en: 'Fifth', vi: 'Quãng 5' },
        { en: 'Seventh', vi: 'Quãng 7' },
      ],
      explain: {
        en: 'The two always add up to 9: 3 + 6, 4 + 5, 2 + 7. [Major](major) turns into [minor](minor), and perfect stays perfect.',
        vi: 'Hai số luôn cộng lại bằng 9: 3 + 6, 4 + 5, 2 + 7. [Trưởng](major) lật thành [thứ](minor), còn đúng vẫn là đúng.',
      },
    },
  ],
}
