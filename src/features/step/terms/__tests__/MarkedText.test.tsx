// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { setLocale } from '@/core/i18n/locale'
import { MarkedText } from '../MarkedText'
import { parseMusic } from '@/core/theory/musicText'
import { parseMarkedText } from '../parseMarkedText'
import { TERMS } from '../terms'
import type { Term } from '../types'

afterEach(cleanup)

it('splits text around marked words', () => {
  expect(parseMarkedText('Go up a [fifth](fifth).')).toEqual(['Go up a ', { word: 'fifth', termId: 'fifth' }, '.'])
  expect(parseMarkedText('No marks (at all)')).toEqual(['No marks (at all)'])
})

it('refuses a term that does not exist', () => {
  expect(() => parseMarkedText('[oops](nope)')).toThrow(/nope/)
})

it('ties each word to its own explanation', () => {
  setLocale('en')
  render(<MarkedText text="[Major](major) or [minor](minor)?" />)
  const help = document.getElementById(screen.getByRole('button', { name: 'minor' }).getAttribute('popovertarget') ?? '')
  expect(help?.textContent).toContain('The darker sound')
})

it('draws the keys of an example, with its home note among them', () => {
  const drawn = Object.values<Term>(TERMS).filter(({ keys }) => keys !== undefined)
  drawn.forEach(({ keys = '', home }) => expect(parseMusic(keys).flat().map(({ name }) => name)).toContain(home))
  setLocale('en')
  render(<MarkedText text="[fifth](fifth)" />)
  expect(screen.getByRole('img', { name: 'Piano keys: C, G', hidden: true })).toBeTruthy()
})
