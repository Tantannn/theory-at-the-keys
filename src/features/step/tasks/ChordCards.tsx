import { useTranslate } from '@/core/i18n/locale'
import type { Text } from '@/core/i18n/text'
import { chordName, chordsInKey, identifyChord } from '@/core/theory/chords'
import type { Chord } from '@/core/theory/musicText'
import { mod12, pitchClassOf, prettyName, type NoteName } from '@/core/theory/pitch'
import { Button, Panel } from '@/ui'

const HINT: Text = { en: 'Press a chord to hear it', vi: 'Nhấn vào từng hợp âm để nghe' }

const FIFTH = 7

/** 'V' for G major at home in C. A chord of the major key wins over the same chord in minor. */
const romanOf = (root: NoteName, quality: string, home: NoteName | undefined) => {
  if (home === undefined) return undefined
  const keys = [{ root: home, mode: 'major' } as const, { root: home, mode: 'minor' } as const]
  const inKey = keys
    .flatMap(chordsInKey)
    .find((chord) => pitchClassOf(chord.root) === pitchClassOf(root) && chord.quality === quality)
  if (inKey) return inKey.roman
  // Minor keys list only the raised V, but the plain scale gives a minor v.
  return quality === 'minor' && pitchClassOf(root) === mod12(pitchClassOf(home) + FIFTH) ? 'v' : undefined
}

const describeChord = (chord: Chord, home: NoteName | undefined) => {
  const names = chord.map(({ name }) => name)
  const heard = identifyChord(chord.map(({ midi }) => midi), names)
  const uniqueNames = [...new Map(chord.map(({ midi, name }) => [mod12(midi), prettyName(name)])).values()]
  return { name: heard && chordName(heard), roman: heard && romanOf(heard.root, heard.quality, home), notes: uniqueNames.join(' – ') }
}

interface ChordCardsProps {
  readonly chords: readonly Chord[]
  readonly home: NoteName | undefined
  /** The one that is sounding. */
  readonly nowIndex: number | null
  readonly onPlay: (index: number) => void
}

export const ChordCards = ({ chords, home, nowIndex, onPlay }: ChordCardsProps) => {
  const t = useTranslate()

  return (
    <Panel>
      <p className="mb-2 text-[13px] text-muted">{t(HINT)}</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {chords.map((chord, i) => {
          const { name, roman, notes } = describeChord(chord, home)
          return (
            <Button
              key={i}
              variant="bare"
              className={`rounded-xl border px-3 py-2 text-left transition hover:border-felt/40 ${
                i === nowIndex ? 'border-felt/70 bg-felt/15' : 'border-line bg-raised/80'
              }`}
              onClick={() => onPlay(i)}
            >
              {roman && <span className="block font-mono text-sm font-bold text-tone">{roman}</span>}
              {name && <span className="block font-bold">{t(name)}</span>}
              <span className="block font-mono text-[13px] text-muted">{notes}</span>
            </Button>
          )
        })}
      </div>
    </Panel>
  )
}
