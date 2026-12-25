import type { Text, Translated } from '@/core/i18n/text'
import { chordName, chordsInKey, identifyChord } from '@/core/theory/chords'
import { mod12, nameOfPitch, pitchClassOf, prettyName } from '@/core/theory/pitch'
import { keyName, spellScale, type MusicKey } from '@/core/theory/scales'

export interface ChordReport {
  readonly headline: Text
  readonly details: Text
}

const NOTHING_PLAYED: ChordReport = {
  headline: { en: 'Play some notes', vi: 'Hãy chơi vài nốt' },
  details: {
    en: 'Click notes below to add or remove them, or hold a chord on a connected piano.',
    vi: 'Bấm các nốt bên dưới để thêm hoặc bỏ, hoặc giữ một hợp âm trên đàn piano đã kết nối.',
  },
}

const NEEDS_MORE: Text = {
  en: 'Add notes until you have at least three different ones.',
  vi: 'Thêm nốt cho đến khi có ít nhất ba nốt khác nhau.',
}
const UNKNOWN_CHORD: Text = {
  en: 'No chord name I know for these notes.',
  vi: 'Ứng dụng không biết hợp âm nào gồm các nốt này.',
}

const describeInversion = (bass: string): Translated => ({
  en: `${bass} at the bottom (an inversion)`,
  vi: `${bass} ở dưới cùng (thể đảo)`,
})

const describeRole = (roman: string | undefined, key: MusicKey): Translated => {
  const { en, vi } = keyName(key)
  if (roman === undefined) {
    return { en: `Not one of the basic chords in ${en}`, vi: `Không phải hợp âm cơ bản của giọng ${vi}` }
  }
  return { en: `${roman} in ${en}`, vi: `${roman} của giọng ${vi}` }
}

/** Say what the pressed keys are, and what job they do in the chosen key. */
export const describeKeys = (midis: readonly number[], key: MusicKey): ChordReport => {
  if (midis.length === 0) return NOTHING_PLAYED

  const scale = spellScale(key)
  const names = midis
    .toSorted((a, b) => a - b)
    .map((midi) => prettyName(nameOfPitch(midi, scale)))
    .join(' ')
  const chord = identifyChord(midis, scale)
  if (!chord) {
    const needsMore = new Set(midis.map(mod12)).size < 3
    return {
      headline: names,
      details: needsMore ? NEEDS_MORE : UNKNOWN_CHORD,
    }
  }

  const role = chordsInKey(key).find(
    ({ root, quality }) => quality === chord.quality && pitchClassOf(root) === pitchClassOf(chord.root),
  )
  const facts = [
    ...(chord.isInverted ? [describeInversion(prettyName(chord.bass))] : []),
    describeRole(role?.roman, key),
  ]
  return {
    headline: chordName(chord),
    details: {
      en: `${[names, ...facts.map(({ en }) => en)].join('. ')}.`,
      vi: `${[names, ...facts.map(({ vi }) => vi)].join('. ')}.`,
    },
  }
}
