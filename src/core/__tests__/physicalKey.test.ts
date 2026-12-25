import { describe, expect, it } from 'vitest'
import { createKeyReader } from '../physicalKey'

const read = (key: string, code = '') => createKeyReader()({ code, key, timeStamp: 0 })

describe('createKeyReader', () => {
  it('trusts the physical key when there is one', () => {
    expect(read('q', 'KeyA')).toBe('KeyA')
  })

  it.each([
    ['á', 'KeyS'],
    ['ấ', 'KeyS'],
    ['à', 'KeyF'],
    ['ạ', 'KeyJ'],
    ['ư', 'KeyW'],
    ['â', 'KeyA'],
    ['đ', 'KeyD'],
    ['g', 'KeyG'],
    [';', 'Semicolon'],
  ])('traces %s back to %s', (key, code) => {
    expect(read(key)).toBe(code)
  })

  it('ignores keys that are not letters, and letters sent again by the typing tool', () => {
    expect(read('Backspace')).toBeNull()
    const reader = createKeyReader()
    expect(reader({ code: '', key: 'à', timeStamp: 100 })).toBe('KeyF')
    expect(reader({ code: '', key: 'd', timeStamp: 105 })).toBeNull()
    expect(reader({ code: '', key: 'd', timeStamp: 400 })).toBe('KeyD')
  })
})
