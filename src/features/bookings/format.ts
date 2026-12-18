const TZ = 'Asia/Kolkata'

function parts(iso: string, options: Intl.DateTimeFormatOptions): Record<string, string> {
  const out: Record<string, string> = {}
  for (const p of new Intl.DateTimeFormat('en-US', { timeZone: TZ, ...options }).formatToParts(
    new Date(iso),
  )) {
    out[p.type] = p.value
  }
  return out
}

/** "Thu, Oct 8" */
export function formatDay(iso: string): string {
  const p = parts(iso, { weekday: 'short', month: 'short', day: 'numeric' })
  return `${p.weekday}, ${p.month} ${p.day}`
}

function clock(iso: string): { time: string; meridiem: string } {
  const p = parts(iso, { hour: 'numeric', minute: '2-digit', hour12: true })
  return { time: `${p.hour}:${p.minute}`, meridiem: (p.dayPeriod ?? '').toUpperCase() }
}

/** "4:00 PM" */
export function formatTime(iso: string): string {
  const c = clock(iso)
  return `${c.time} ${c.meridiem}`
}

/** "4:00 – 4:30 PM", or "11:30 AM – 12:00 PM" across noon. */
export function formatTimeRange(startIso: string, endIso: string): string {
  const s = clock(startIso)
  const e = clock(endIso)
  return s.meridiem === e.meridiem
    ? `${s.time} – ${e.time} ${e.meridiem}`
    : `${s.time} ${s.meridiem} – ${e.time} ${e.meridiem}`
}

/** Calendar day in the demo timezone, e.g. "2026-10-05". */
export function dayKey(iso: string | Date): string {
  const p = parts(typeof iso === 'string' ? iso : iso.toISOString(), {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
  return `${p.year}-${p.month}-${p.day}`
}

/** "WED" */
export function weekdayShort(iso: string): string {
  return (parts(iso, { weekday: 'short' }).weekday ?? '').toUpperCase()
}

export function dayOfMonth(iso: string): string {
  return parts(iso, { day: 'numeric' }).day ?? ''
}

export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
}

/** "2h 15m", "45m", "2h" */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 60_000))
  const h = Math.floor(total / 60)
  const m = total % 60
  if (h === 0) return `${m}m`
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

export function callTypeLabel(type: 'video' | 'voice'): string {
  return type === 'video' ? 'Video' : 'Voice'
}

/** Date-tile pieces for a call relative to the demo "now". */
export function dateParts(iso: string, now: Date): { today: boolean; weekday: string; day: string } {
  return {
    today: dayKey(iso) === dayKey(now),
    weekday: weekdayShort(iso),
    day: dayOfMonth(iso),
  }
}
