import { useState } from 'react'
import { itemAt } from '@/core/listUtils'
import type { Note, NoteName } from '@/core/theory/pitch'
import { beatLengthMs, METRONOME_LEAD_MS, playEvents, playMusic, useMetronome } from '@/features/instrument'
import type { SongEvent } from './songPlayback'

const CHORD_MS = 1300

interface Sounding {
  readonly chord: readonly Note[]
  readonly melody: readonly Note[]
  readonly home: NoteName
}
const SILENCE: Sounding = { chord: [], melody: [], home: 'C' }

interface PlaySongInput {
  readonly events: readonly SongEvent[]
  readonly home: NoteName
  readonly bpm: number
  readonly beatsPerBar: number
  /** One bar of clicks to get ready, then a click on every beat. */
  readonly withClicks: boolean
}

export const useSongPlayer = () => {
  const metronome = useMetronome()

  const [isPlaying, setIsPlaying] = useState(false)
  /** Melody note that is sounding, by its place on the sheet. */
  const [nowIndex, setNowIndex] = useState<number | null>(null)
  const [sounding, setSounding] = useState(SILENCE)

  const clear = () => setSounding(SILENCE)
  const playSong = ({ events, home, bpm, beatsPerBar, withClicks }: PlaySongInput) => {
    const wait = withClicks ? METRONOME_LEAD_MS + beatsPerBar * beatLengthMs(bpm) : 0
    playEvents(
      events.map((event) => ({ ...event, atMs: event.atMs + wait })),
      {
        onEvent: (i) => {
          const { notes, melodyIndex } = itemAt(events, i)
          setSounding((current) => ({ ...current, home, [melodyIndex === null ? 'chord' : 'melody']: notes }))
          if (melodyIndex !== null) setNowIndex(melodyIndex)
        },
        onStop: () => {
          metronome.stop()
          setIsPlaying(false)
          setNowIndex(null)
          clear()
        },
      },
    )
    if (withClicks) metronome.start({ bpm, beatsPerBar })
    setIsPlaying(true)
  }
  const playChord = (notes: readonly Note[], home: NoteName) => {
    playMusic([notes], CHORD_MS)
    setSounding({ chord: notes, melody: [], home })
  }

  return { isPlaying, nowIndex, sounding, beat: metronome.beat, playSong, playChord, clear }
}
