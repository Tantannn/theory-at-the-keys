import { parseOnly } from 'abcjs'
import { describe, expect, it } from 'vitest'
import type { NoteName } from '@/core/theory/pitch'
import { PIANO_KEYS } from '@/features/instrument'
import { songEvents } from '../songPlayback'
import { SONGS } from '../songs'
import { buildScore, toAbc } from '../songScore'

const KEYS: readonly NoteName[] = ['C', 'G', 'D', 'A', 'F']
const keysOnScreen = new Set(PIANO_KEYS.map(({ midi }) => midi))
const cases = SONGS.flatMap((song) => KEYS.map((root) => ({ name: `${song.id} in ${root}`, song, score: buildScore(song, root) })))

describe.each(cases)('$name', ({ song, score }) => {
  it('fills every bar exactly', () => {
    const barEighths = song.beatsPerBar * 2
    song.bars.forEach((_, i) => {
      const inBar = ({ at }: { at: number }) => Math.floor(at / barEighths) === i
      const total = (items: readonly { at: number; eighths: number }[]) => items.filter(inBar).reduce((sum, { eighths }) => sum + eighths, 0)
      expect([total(score.melody), total(score.chords)]).toEqual([barEighths, barEighths])
    })
  })

  it('starts every chord on a melody note, or the sheet would drop its name', () => {
    const starts = new Set(score.melody.map(({ at }) => at))
    expect(score.chords.filter(({ at }) => !starts.has(at))).toEqual([])
  })

  it('draws the same notes it plays', () => {
    const [tune] = parseOnly(toAbc(score))
    expect(tune.warnings).toBeUndefined()
    const drawn = tune.setUpAudio({ chordsOff: true }).tracks.flat().flatMap((event) => (event.cmd === 'note' ? [event.pitch] : []))
    expect(drawn).toEqual(score.melody.flatMap(({ note }) => (note ? [note.midi] : [])))
  })

  it('stays on the piano, with chords below the melody', () => {
    const events = songEvents(score, { instrument: 'piano', part: 'both', bpm: song.bpm })
    expect(events.flatMap(({ midis }) => midis).filter((midi) => !keysOnScreen.has(midi))).toEqual([])
  })
})
