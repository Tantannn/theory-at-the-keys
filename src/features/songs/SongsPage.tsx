import { useState } from 'react'
import { useTranslate } from '@/core/i18n/locale'
import { itemAt } from '@/core/listUtils'
import { chordSymbol } from '@/core/theory/chords'
import { prettyName, type NoteName } from '@/core/theory/pitch'
import { useMediaQuery } from '@/core/useMediaQuery'
import {
  BeatLights,
  marksForNotes,
  stopMusic,
  useInstrument,
  useKeyMarks,
  useStopMusicOnLeave,
  voiceChord,
} from '@/features/instrument'
import { NoteValueLegend, RomanNumeralHelp, SheetMusic } from '@/features/notation'
import { Button, Card, Choice, Page, Row } from '@/ui'
import { SongCards } from './SongCards'
import { PARTS, songEvents, type Part } from './songPlayback'
import { SONGS } from './songs'
import { buildScore, toAbc } from './songScore'
import { PART_NAMES, SONGS_TEXT } from './songsText'
import { useSongPlayer } from './useSongPlayer'

const KEYS: readonly NoteName[] = ['C', 'G', 'D', 'A', 'F']
const SLOW_RATIO = 0.55

export const SongsPage = () => {
  const t = useTranslate()
  const instrument = useInstrument()
  const isNarrow = useMediaQuery('(max-width: 640px)')
  const player = useSongPlayer()
  useStopMusicOnLeave()

  const [song, setSong] = useState(() => itemAt(SONGS, 0))
  const [root, setRoot] = useState<NoteName>('C')
  const [part, setPart] = useState<Part>('both')
  const [isSlow, setIsSlow] = useState(false)
  const [withClicks, setWithClicks] = useState(false)

  const { isPlaying, nowIndex, sounding } = player
  const score = buildScore(song, root)
  const chords = [...new Map(score.chords.map(({ chord }) => [chord.roman, chord])).values()]
  const sheetMarks = new Map(nowIndex === null ? [] : [[nowIndex, 'now' as const]])
  const marks = marksForNotes([...sounding.chord, ...sounding.melody], sounding.home)

  const play = () => {
    const bpm = song.bpm * (isSlow ? SLOW_RATIO : 1)
    const events = songEvents(score, { instrument, part, bpm })
    player.playSong({ events, home: root, bpm, beatsPerBar: song.beatsPerBar, withClicks })
  }
  /** What is playing no longer matches the page, so stop it. */
  const changing =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      stopMusic()
      player.clear()
      set(value)
    }

  useKeyMarks(marks, sounding.melody.length === 0)

  return (
    <Page>
      <div className="mx-auto flex max-w-5xl flex-col gap-4">
        <SongCards current={song} onPick={changing(setSong)} />
        <Card className="flex flex-col gap-4 p-4 sm:p-6">
          <h2 className="sr-only">{t(song.title)}</h2>
          <Row>
        <Button variant="primary" onClick={isPlaying ? stopMusic : play}>
          {t(isPlaying ? SONGS_TEXT.stop : SONGS_TEXT.play)}
        </Button>
        <Button aria-pressed={isSlow} onClick={() => changing(setIsSlow)(!isSlow)}>
          {t(SONGS_TEXT.slow)}
        </Button>
        <Button aria-pressed={withClicks} onClick={() => changing(setWithClicks)(!withClicks)}>
          {t(SONGS_TEXT.clicks)}
        </Button>
        {withClicks && <BeatLights beatsPerBar={song.beatsPerBar} beat={player.beat} />}
          </Row>
          <Row>
        <Choice label={t(SONGS_TEXT.part)} value={part} onChange={changing(setPart)} options={PARTS.map((value) => ({ value, name: t(PART_NAMES[value]) }))} />
        <Choice label={t(SONGS_TEXT.key)} value={root} onChange={changing(setRoot)} options={KEYS.map((value) => ({ value, name: prettyName(value) }))} />
          </Row>
          <SheetMusic abc={toAbc(score, isNarrow ? 2 : 4)} label={t(song.title)} withTab={instrument === 'guitar'} staffWidth={isNarrow ? 400 : 740} marks={sheetMarks} />
        <NoteValueLegend
          lengths={score.melody.flatMap(({ note, eighths }) => (note ? [eighths] : []))}
          hasRest={score.melody.some(({ note }) => note === null)}
          nowEighths={nowIndex === null ? undefined : score.melody[nowIndex]?.eighths}
        />
        </Card>
        <Card className="flex flex-col gap-3 p-4 sm:p-6">
          <h3 className="text-lg">{t(SONGS_TEXT.chords)}</h3>
        <div className="flex flex-wrap gap-2">
          {chords.map((chord) => (
            <Button key={chord.roman} className="grid min-w-20 text-center leading-tight" onClick={() => player.playChord(voiceChord(instrument, chord), chord.root)}>
              <span className="font-display text-lg font-bold">{chordSymbol(chord)}</span>
              <span className="text-sm text-muted">{chord.roman}</span>
            </Button>
          ))}
        </div>
          <p className="text-sm text-muted">{t(SONGS_TEXT.tryKeys)}</p>
          <RomanNumeralHelp />
        </Card>
      </div>
    </Page>
  )
}
