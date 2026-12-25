import { z } from 'zod'
import { createPersistedStore } from '@/core/state/persistedStore'
import { useStore } from '@/core/state/store'

export const INSTRUMENTS = ['piano', 'guitar'] as const
export type Instrument = (typeof INSTRUMENTS)[number]

export const instrumentStore = createPersistedStore<Instrument>('instrument', z.enum(INSTRUMENTS), 'piano')
export const useInstrument = () => useStore(instrumentStore)
