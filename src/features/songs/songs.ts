import type { Text } from '@/core/i18n/text'

/**
 * melody: scale steps, `5,` one octave down, `1'` one octave up, `r` a rest. `:n` = length in eighth notes (default 2).
 * chords: Roman numerals sharing the bar equally, or with their own `:n`.
 */
export interface SongBar {
  readonly chords: string
  readonly melody: string
}

export interface Song {
  readonly id: string
  readonly title: Text
  readonly source: Text
  readonly beatsPerBar: 3 | 4
  /** Quarter notes per minute. */
  readonly bpm: number
  readonly bars: readonly SongBar[]
}

const TRADITIONAL: Text = { en: 'Traditional', vi: 'Dân ca' }

const bar = (chords: string, melody: string): SongBar => ({ chords, melody })

const TWINKLE_OPENING = [bar('I', '1 1 5 5'), bar('IV I', '6 6 5:4'), bar('IV I', '4 4 3 3'), bar('V I', '2 2 1:4')]
const TWINKLE_MIDDLE = [bar('I IV', '5 5 4 4'), bar('I V', '3 3 2:4')]

/** Old enough to be in the public domain, or written for this app. Keep it that way. */
export const SONGS: readonly Song[] = [
  {
    id: 'ode-to-joy',
    title: { en: 'Ode to Joy', vi: 'Khải hoàn ca (Ode to Joy)' },
    source: 'Beethoven, 1824',
    beatsPerBar: 4,
    bpm: 108,
    bars: [
      bar('I', '3 3 4 5'),
      bar('V', '5 4 3 2'),
      bar('I', '1 1 2 3'),
      bar('I V', '3:3 2:1 2:4'),
      bar('I', '3 3 4 5'),
      bar('V', '5 4 3 2'),
      bar('I', '1 1 2 3'),
      bar('V I', '2:3 1:1 1:4'),
    ],
  },
  {
    id: 'twinkle',
    title: { en: 'Twinkle, Twinkle, Little Star', vi: 'Twinkle, Twinkle, Little Star' },
    source: { en: 'French tune, 1700s', vi: 'Giai điệu Pháp, thế kỷ 18' },
    beatsPerBar: 4,
    bpm: 104,
    bars: [...TWINKLE_OPENING, ...TWINKLE_MIDDLE, ...TWINKLE_MIDDLE, ...TWINKLE_OPENING],
  },
  {
    id: 'four-chord-loop',
    title: { en: 'Four-chord pop loop', vi: 'Tiến trình bốn hợp âm nhạc pop' },
    source: { en: 'Written for this app', vi: 'Viết riêng cho ứng dụng này' },
    beatsPerBar: 4,
    bpm: 96,
    bars: [
      bar('I', '1 3 5 3'),
      bar('V', '2 5 7 5'),
      bar('vi', "1' 6 3 6"),
      bar('IV', "4 6 1' 6"),
      bar('I', '5 3 1 3'),
      bar('V', '2:4 7,:4'),
      bar('vi', '1:4 3:4'),
      bar('IV', '6 4 1 4'),
      bar('I', '1:8'),
    ],
  },
  {
    id: 'when-the-saints',
    title: 'When the Saints Go Marching In',
    source: TRADITIONAL,
    beatsPerBar: 4,
    bpm: 132,
    bars: [
      bar('I', 'r 1 3 4'),
      bar('I', '5:8'),
      bar('I', 'r 1 3 4'),
      bar('I', '5:8'),
      bar('I', 'r 1 3 4'),
      bar('I', '5:4 3:4'),
      bar('I', '1:4 3:4'),
      bar('V', '2:8'),
      bar('I', 'r 3 3 2'),
      bar('I', '1:6 1'),
      bar('I', '3:4 5 5'),
      bar('IV', '4:8'),
      bar('IV', 'r:4 3 4'),
      bar('I', '5:4 3:4'),
      bar('I V', '1:4 2:4'),
      bar('I', '1:8'),
    ],
  },
  {
    id: 'amazing-grace',
    title: 'Amazing Grace',
    source: { en: 'American hymn, 1835 tune', vi: 'Thánh ca Mỹ, giai điệu năm 1835' },
    beatsPerBar: 3,
    bpm: 84,
    bars: [
      bar('I', 'r:4 5,'),
      bar('I', '1:4 3:1 1:1'),
      bar('I', '3:4 2'),
      bar('IV', '1:4 6,'),
      bar('I', '5,:4 5,'),
      bar('I', '1:4 3:1 1:1'),
      bar('I', '3:4 2'),
      bar('V', '5:6'),
      bar('V', 'r:4 3'),
      bar('I', '5:4 3:1 1:1'),
      bar('I', '3:4 2'),
      bar('IV', '1:4 6,'),
      bar('I', '5,:4 5,'),
      bar('vi', '1:4 3:1 1:1'),
      bar('V', '3:4 2'),
      bar('I', '1:6'),
    ],
  },
  {
    id: 'canon-chords',
    title: { en: 'Canon, simplified', vi: 'Canon, bản đơn giản' },
    source: { en: 'After Pachelbel, about 1690', vi: 'Theo Pachelbel, khoảng năm 1690' },
    beatsPerBar: 4,
    bpm: 88,
    bars: [
      bar('I V', "3':4 2':4"),
      bar('vi iii', "1':4 7:4"),
      bar('IV I', '6:4 5:4'),
      bar('IV V', '6:4 7:4'),
      bar('I V', "1' 5 7 5"),
      bar('vi iii', '6 3 5 3'),
      bar('IV I', '4 1 3 1'),
      bar('IV V', '4 6 5 7'),
      bar('I', "1':8"),
    ],
  },
]
