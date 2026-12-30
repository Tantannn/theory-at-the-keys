// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { setLocale } from '@/core/i18n/locale'
import { StepView } from '../StepView'
import type { LearnStep, StepPicture } from '../types'

vi.mock('@/core/audio/synth', () => ({
  createSynth: () => ({ noteOn: () => {}, noteOff: () => {}, wake: () => {}, click: () => {}, chime: () => {} }),
}))

const CHORD_MS = 1000

const show = (music: string, picture: StepPicture) => {
  const step: LearnStep = { id: 'test', kind: 'learn', title: 'Test', music, picture, tempoMs: CHORD_MS }
  return render(<StepView step={step} onSolved={() => {}} header={null} focusTitle={false} actions={null} />)
}
const pass = (ms: number) => {
  act(() => {
    vi.advanceTimersByTime(ms)
  })
}
const hearIt = () => {
  fireEvent.click(screen.getByRole('button', { name: /Hear it/ }))
  pass(1)
}
const litKeys = () => screen.queryAllByRole('button', { pressed: true }).map((key) => key.getAttribute('aria-label'))

beforeEach(() => {
  vi.useFakeTimers()
  setLocale('en')
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

it('lights up each key on the circle while its chord sounds', () => {
  show('C4+E4+G4 A4+C5+E5', { kind: 'circle' })
  expect(litKeys()).toEqual([])
  hearIt()
  expect(litKeys()).toEqual(['C major'])
  pass(CHORD_MS)
  expect(litKeys()).toEqual(['A minor'])
  pass(CHORD_MS)
  expect(litKeys()).toEqual([])
})

it('lights up a pressed key on the circle, and stops the lesson music', () => {
  show('C4+E4+G4 A4+C5+E5', { kind: 'circle' })
  hearIt()
  fireEvent.click(screen.getByRole('button', { name: 'D major' }))
  expect(litKeys()).toEqual(['D major'])
  pass(CHORD_MS * 3)
  expect(litKeys()).toEqual([])
})

it.each<[string, StepPicture, string]>([
  ['ruler', { kind: 'ruler' }, 'circle.fill-tone'],
  ['staff', { kind: 'staff', clef: 'treble' }, 'ellipse.fill-tone'],
])('lights up one note at a time on the %s', (_, picture, lit) => {
  const { container } = show('C4 D4 E4', picture)
  const litPlaces = () => [...container.querySelectorAll(lit)].map((dot) => Number(dot.getAttribute('cx')))
  expect(litPlaces()).toEqual([])
  hearIt()
  const [first] = litPlaces()
  expect(litPlaces()).toHaveLength(1)
  pass(CHORD_MS)
  expect(litPlaces()).toHaveLength(1)
  expect(litPlaces()[0]).toBeGreaterThan(first!)
  pass(CHORD_MS * 2)
  expect(litPlaces()).toEqual([])
})
