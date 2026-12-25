import { useTranslate } from '@/core/i18n/locale'
import { Button } from '@/ui'
import { SONGS, type Song } from './songs'
import { SONGS_TEXT } from './songsText'

const numeralsOf = ({ bars }: Song) => [
  ...new Set(bars.flatMap(({ chords }) => chords.split(' ').map((chord) => chord.split(':')[0]))),
]

interface SongCardsProps {
  readonly current: Song
  readonly onPick: (song: Song) => void
}

/** A grid, or a row to swipe on phones, so the sheet stays near the top. */
export const SongCards = ({ current, onPick }: SongCardsProps) => {
  const t = useTranslate()

  return (
    <div role="group" aria-label={t(SONGS_TEXT.pickSong)} className="flex [scrollbar-width:none] gap-3 overflow-x-auto md:grid md:grid-cols-3">
      {SONGS.map((song) => (
        <Button
          key={song.id}
          variant="bare"
          aria-pressed={song === current}
          className="w-60 shrink-0 rounded-2xl border border-line bg-panel px-4 py-3 text-left transition hover:border-muted/50 aria-pressed:border-felt/50 aria-pressed:bg-felt/12 md:w-auto"
          onClick={() => onPick(song)}
        >
          <span className="block truncate font-bold">{t(song.title)}</span>
          <span className="flex justify-between gap-2 text-[13px]">
            <span className="truncate text-muted">{t(song.source)}</span>
            <span className="shrink-0 font-mono font-semibold text-tone">{numeralsOf(song).join(' ')}</span>
          </span>
        </Button>
      ))}
    </div>
  )
}
