import type { Text } from '@/core/i18n/text'
import type { Part } from './songPlayback'

export const SONGS_TEXT = {
  pickSong: { en: 'Song', vi: 'Bài hát' },
  key: { en: 'Key', vi: 'Giọng' },
  part: { en: 'Play', vi: 'Phần chơi' },
  play: { en: 'Play song', vi: 'Phát bài' },
  stop: { en: 'Stop', vi: 'Dừng' },
  clicks: { en: 'Metronome', vi: 'Đếm nhịp' },
  slow: { en: 'Slow', vi: 'Chậm' },
  chords: { en: 'Chords in this song', vi: 'Hợp âm trong bài' },
  tryKeys: {
    en: 'Change the key: the chord names above the staff change, the numerals below it don’t.',
    vi: 'Thử đổi giọng: tên hợp âm phía trên khuông nhạc thay đổi, số La Mã phía dưới thì không.',
  },
} as const satisfies Record<string, Text>

export const PART_NAMES: Record<Part, Text> = {
  both: { en: 'Both', vi: 'Cả hai' },
  melody: { en: 'Melody', vi: 'Giai điệu' },
  chords: { en: 'Chords', vi: 'Hợp âm' },
}
