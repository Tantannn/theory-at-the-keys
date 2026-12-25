const SECONDS = 3
const DAMPING = 0.996

/** Karplus-Strong: a burst of noise circling a short delay line sounds like a plucked string. */
export const createPluck = (context: AudioContext, frequency: number): AudioBufferSourceNode => {
  const { sampleRate } = context
  const period = Math.round(sampleRate / frequency)
  const buffer = context.createBuffer(1, sampleRate * SECONDS, sampleRate)
  const samples = buffer.getChannelData(0)
  samples.forEach((_, i) => {
    if (i <= period) {
      samples[i] = Math.random() * 2 - 1
      return
    }
    samples[i] = (((samples[i - period] ?? 0) + (samples[i - period - 1] ?? 0)) / 2) * DAMPING
  })
  const source = context.createBufferSource()
  source.buffer = buffer
  // The delay line only holds whole samples; correct the small tuning error.
  source.playbackRate.value = (frequency * (period + 0.5)) / sampleRate
  return source
}
