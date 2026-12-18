import { load, remove, resetDemo, save } from './client'

export { resetDemo }

/** Demo rules, documented in the README. */
export const DEMO = {
  existingDomain: '@existing.test',
  wrongPassword: 'wrongpass',
  wrongCode: '000000',
  takenUsername: 'taken',
}

/**
 * Demo time offset (ms added to the fixed demo "now"), set by the demo time control so the
 * join window / call-started states (C48, C50, C51, C51b) can be reached. 0 = default demo time.
 */
export function getDemoOffsetMs(): number {
  return load<number>(
    'demo-offset-ms',
    0,
    (v): v is number => typeof v === 'number' && Number.isFinite(v),
  )
}

export function setDemoOffsetMs(ms: number): void {
  if (ms === 0) remove('demo-offset-ms')
  else save('demo-offset-ms', ms)
}
