interface BeatLightsProps {
  readonly beatsPerBar: number
  /** Beats since the start, or null when silent. */
  readonly beat: number | null
}

/** The count, "1 2 3 4", with the current beat lit. The clicks say the same to anyone not looking. */
export const BeatLights = ({ beatsPerBar, beat }: BeatLightsProps) => (
  <div aria-hidden className="flex gap-2">
    {Array.from({ length: beatsPerBar }, (_, i) => (
      <span
        key={i}
        className={`grid size-9 place-items-center rounded-full border-2 font-bold ${
          beat !== null && beat % beatsPerBar === i ? 'border-felt bg-felt text-on-felt' : 'border-line text-muted'
        }`}
      >
        {i + 1}
      </span>
    ))}
  </div>
)
