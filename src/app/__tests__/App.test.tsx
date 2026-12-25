// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { App } from '../App'

const chime = vi.hoisted(() => vi.fn())
vi.mock('@/core/audio/synth', () => ({ createSynth: () => ({ noteOn: () => {}, noteOff: () => {}, wake: () => {}, click: () => {}, chime }) }))

beforeEach(() => {
  chime.mockClear()
  vi.stubGlobal('matchMedia', () => ({ matches: true, addEventListener: () => {}, removeEventListener: () => {} }))
  window.location.hash = ''
})
afterEach(cleanup)

it('solves a play task after a wrong note, and remembers it', async () => {
  const user = userEvent.setup()
  render(<App />)

  for (let step = 1; step < 4; step += 1) await user.click(screen.getByRole('button', { name: 'Next →' }))
  await user.click(screen.getByRole('button', { name: 'A half step' }))
  expect(screen.getByText(/^Right\. No key sits between them/)).toBeTruthy()

  await user.click(screen.getByRole('button', { name: 'Next →' }))
  await user.keyboard('[KeyA]')
  expect(screen.getByText('That was C. Try again.')).toBeTruthy()
  expect(chime).toHaveBeenCalledTimes(1)
  await user.keyboard('[KeyD][KeyT]')
  expect(screen.getByText(/^Right\. E to F♯/)).toBeTruthy()
  expect(chime).toHaveBeenCalledTimes(2)

  expect(screen.getByRole('button', { name: /^1 ?Half steps and whole steps ?2\/2/ })).toBeTruthy()
  expect(localStorage.getItem('theory-at-the-keys:course')).toContain('how-far-is-b-to-c')
})

it('names a chord picked on the screen piano', async () => {
  const user = userEvent.setup()
  window.location.hash = 'explore'
  render(<App />)

  for (const name of ['E 4', 'G 4', 'C 5']) await user.click(screen.getByRole('button', { name }))
  expect(screen.getByText('C major', { selector: 'p' })).toBeTruthy()
  expect(screen.getByText(/E at the bottom \(an inversion\)\. I in C major/)).toBeTruthy()
})

it('switches language and instrument, and remembers both', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'Tiếng Việt' }))
  expect(screen.getByRole('link', { name: 'Luyện tập' })).toBeTruthy()
  expect(document.documentElement.lang).toBe('vi')
  await user.click(screen.getByRole('button', { name: 'Guitar' }))
  expect(screen.getByRole('button', { name: 'Dây 5, phím 3: C' })).toBeTruthy()
  expect(screen.getByText('Tìm nốt trên cần đàn', { selector: 'span' })).toBeTruthy()
  expect(localStorage.getItem('theory-at-the-keys:locale')).toContain('vi')

  await user.click(screen.getByRole('button', { name: 'English' }))
  await user.click(screen.getByRole('button', { name: 'Piano' }))
})
