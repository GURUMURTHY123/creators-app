/** Calendar helpers on "yyyy-mm-dd" strings (timezone-free: all maths in UTC). */

export function toMs(iso: string): number {
  const [y = 1970, m = 1, d = 1] = iso.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

export function toIso(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10)
}

const DAY_MS = 86_400_000

export function daysBetween(a: string, b: string): number {
  return Math.round((toMs(b) - toMs(a)) / DAY_MS) + 1
}

const fmt = (iso: string, o: Intl.DateTimeFormatOptions) =>
  new Date(toMs(iso)).toLocaleDateString('en-US', { timeZone: 'UTC', ...o })

/** "Tue, Oct 20" */
export function formatLong(iso: string): string {
  return fmt(iso, { weekday: 'short', month: 'short', day: 'numeric' })
}

export function monthTitle(year: number, month: number): string {
  return fmt(toIso(Date.UTC(year, month, 1)), { month: 'long', year: 'numeric' })
}

export function monthShort(iso: string): string {
  return fmt(iso, { month: 'short' })
}

export function dayNumber(iso: string): number {
  return Number(iso.slice(8, 10))
}

/** Month cells, Monday first: leading nulls pad the first week. */
export function monthCells(year: number, month: number): Array<string | null> {
  const first = Date.UTC(year, month, 1)
  const lead = (new Date(first).getUTCDay() + 6) % 7
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  return [
    ...Array<null>(lead).fill(null),
    ...Array.from({ length: count }, (_, i) => toIso(first + i * DAY_MS)),
  ]
}
