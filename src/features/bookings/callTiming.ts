export type CallPhase = 'later' | 'soon' | 'join' | 'started'

/** Notification appears this long before a call (C51 UX note), the join window opens at 10. */
export const SOON_MINUTES = 30
export const JOIN_MINUTES = 10

export function getCallPhase(now: Date, start: Date): CallPhase {
  const ms = start.getTime() - now.getTime()
  if (ms <= 0) return 'started'
  if (ms <= JOIN_MINUTES * 60_000) return 'join'
  if (ms <= SOON_MINUTES * 60_000) return 'soon'
  return 'later'
}

/** Whole minutes until the start, rounded up ("Starts in 8 min"). */
export function minutesUntil(now: Date, start: Date): number {
  return Math.max(0, Math.ceil((start.getTime() - now.getTime()) / 60_000))
}

/** Whole minutes since the start ("Started 2 min ago"). */
export function minutesSince(now: Date, start: Date): number {
  return Math.max(0, Math.floor((now.getTime() - start.getTime()) / 60_000))
}
