import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { chordsFromRomans, chordsInKey, chordSymbol, type KeyChord } from '@/core/theory/chords'
import { makeNote, nameOfPitch, prettyName, riseFrom, type Note, type NoteName } from '@/core/theory/pitch'
import { describeSignature, keyName, signatureOf, spellScale, type MusicKey } from '@/core/theory/scales'
import { RomanNumeralHelp, Staff } from '@/features/notation'
import {
  marksForNotes,
  playMusic,
  useHeldKeys,
  useInstrument,
  useKeyMarks,
  useNoteInput,
  voiceChord,
  voiceChords,
} from '@/features/instrument'
import { Button, Card } from '@/ui'
import { describeKeys } from './chordNamer'
import { EXPLORE_TEXT } from './exploreText'
import { PROGRESSIONS } from './progressions'

const MIDDLE_C = 60
const CHORD_MS = 1300
const PROGRESSION_MS = 1000

interface ShownNotes {
  readonly notes: readonly Note[]
  readonly home: NoteName
  readonly isChord?: boolean
}

const toggled = (keys: ReadonlySet<number>, midi: number) =>
  keys.has(midi) ? new Set([...keys].filter((key) => key !== midi)) : new Set([...keys, midi])

interface KeyExplorerProps {
  readonly musicKey: MusicKey
}

/** Everything about one key. Give it a `key` per musical key, so picked notes reset. */
export const KeyExplorer = ({ musicKey }: KeyExplorerProps) => {
  const t = useTranslate()
  const instrument = useInstrument()
  const held = useHeldKeys()

  const [picked, setPicked] = useState<ReadonlySet<number>>(new Set())
  /** null = the scale itself. */
  const [example, setExample] = useState<ShownNotes | null>(null)
  useNoteInput((midi, source) => {
    if (source === 'screen') setPicked((current) => toggled(current, midi))
  })

  const { root, mode } = musicKey
  const scale = spellScale(musicKey)
  const scaleNotes = riseFrom([...scale, root], MIDDLE_C)
  const signature = signatureOf(musicKey)
  const shown: ShownNotes = example ?? { notes: scaleNotes, home: root }
  const pickedNotes = [...picked].map((midi) => makeNote(nameOfPitch(midi, scale), midi))
  const marks = picked.size > 0 ? marksForNotes(pickedNotes) : marksForNotes(shown.notes, shown.home)
  const report = describeKeys([...new Set([...picked, ...held])], musicKey)

  const show = (next: ShownNotes | null) => {
    setPicked(new Set())
    setExample(next)
  }
  const hearScale = () => {
    show(null)
    playMusic(scaleNotes.map((note) => [note]))
  }
  const hearChord = (chord: KeyChord) => {
    const notes = voiceChord(instrument, chord)
    show({ notes, home: chord.root, isChord: true })
    playMusic([notes], CHORD_MS)
  }
  const hearProgression = (romans: string) => {
    const music = voiceChords(instrument, chordsFromRomans(musicKey, romans))
    show({ notes: music.flat(), home: root })
    playMusic(music, PROGRESSION_MS)
  }

  useKeyMarks(marks, picked.size === 0 && shown.isChord === true)

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-col items-start gap-3 p-4 sm:p-5">
        <h2 className="text-3xl">
          {t(keyName(musicKey))}
        </h2>
        <p>
          {scale.map(prettyName).join(' ')}: {t(describeSignature(signature))}.
        </p>
        <div className="w-full">
          <Staff music={scaleNotes.map((note) => [note])} clef="treble" signature={signature} home={root} />
        </div>
        <Button variant="primary" onClick={hearScale}>
          {t(EXPLORE_TEXT.hearScale)}
        </Button>
      </Card>

      <Card className="flex flex-col gap-3 p-4 sm:p-5">
        <h3 className="text-xl">{t(EXPLORE_TEXT.chordsInKey)}</h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(78px,1fr))] gap-2">
          {chordsInKey(musicKey).map((chord) => (
            <Button key={chord.roman} className="grid text-center leading-tight" onClick={() => hearChord(chord)}>
              <span className="font-display text-lg font-bold">{chordSymbol(chord)}</span>
              <span className="text-sm text-muted">{chord.roman}</span>
            </Button>
          ))}
        </div>
        {mode === 'minor' && (
          <p className="text-[15px] text-muted">{t(EXPLORE_TEXT.minorFive)}</p>
        )}
      </Card>

      <Card className="flex flex-col gap-3 p-4 sm:p-5">
        <h3 className="text-xl">{t(EXPLORE_TEXT.progressions)}</h3>
        <RomanNumeralHelp />
        <div className="grid gap-2">
          {PROGRESSIONS[mode].map(({ romans, heardIn }) => (
            <Button
              key={romans}
              className="flex flex-wrap justify-between gap-x-4 text-left"
              onClick={() => hearProgression(romans)}
            >
              <span className="font-bold">{chordsFromRomans(musicKey, romans).map(chordSymbol).join(' ')}</span>
              <span className="text-muted">
                {romans}. {t(heardIn)}
              </span>
            </Button>
          ))}
        </div>
      </Card>

      <Card className="flex flex-col items-start gap-3 p-4 sm:p-5">
        <h3 className="text-xl">{t(EXPLORE_TEXT.whatChord)}</h3>
        <div role="status">
          <p className="font-display text-[28px] leading-tight font-bold">{t(report.headline)}</p>
          <p className="text-[15px] text-muted">{t(report.details)}</p>
        </div>
        <Button onClick={() => show(null)}>{t(EXPLORE_TEXT.clearNotes)}</Button>
      </Card>
    </div>
  )
}
