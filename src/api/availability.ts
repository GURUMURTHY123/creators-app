import { delay, load, save } from './client'
import { SEED_AVAILABILITY } from './seed'
import type { Availability } from './types'

const KEY = 'availability'

export async function getAvailability(): Promise<Availability> {
  await delay()
  return load<Availability>(KEY, SEED_AVAILABILITY)
}

export async function saveAvailability(a: Availability): Promise<Availability> {
  await delay()
  save(KEY, a)
  return a
}
