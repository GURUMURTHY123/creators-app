import { WEEKDAYS, type BookingRules, type Slot, type Weekday } from '../../../api/types'

export type Weekly = Record<Weekday, Slot[]>

export const DAY_LABEL: Record<Weekday, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
}

export const DAY_SHORT: Record<Weekday, string> = {
  monday: 'Mon',
  tuesday: 'Tue',
  wednesday: 'Wed',
  thursday: 'Thu',
  friday: 'Fri',
  saturday: 'Sat',
  sunday: 'Sun',
}

/** Hours given to a day that is switched on from an empty state. */
export const DEFAULT_SLOT: Slot = { start: '10:00', end: '18:00' }

export const DAY_END_MIN = 24 * 60

export function toMinutes(time: string): number {
  const [h = '0', m = '0'] = time.split(':')
  return Number(h) * 60 + Number(m)
}

export function fromMinutes(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

/** "19:00" → "7:00 PM" (as drawn in 3:6140: no leading zero, 12:00 AM at midnight). */
export function formatClock(time: string): string {
  const min = toMinutes(time)
  const h = Math.floor(min / 60) % 24
  const m = min % 60
  const meridiem = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, '0')} ${meridiem}`
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both ends share a meridiem (3:6514). */
export function formatSlot(slot: Slot): string {
  const s = formatClock(slot.start)
  const e = formatClock(slot.end)
  return s.slice(-2) === e.slice(-2) ? `${s.slice(0, -3)} – ${e}` : `${s} – ${e}`
}

export function formatSlots(slots: Slot[]): string {
  return slots.map(formatSlot).join(', ')
}

/** Two slots overlap when they share time; touching ends (1:00 PM / 1:00 PM) do not. */
export function overlaps(a: Slot, b: Slot): boolean {
  return toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end)
}

/** Every time of day on a `stepMin` grid, as "HH:mm" (labels via formatClock). */
export function timeOptions(stepMin = 15): string[] {
  const out: string[] = []
  for (let m = 0; m < DAY_END_MIN; m += stepMin) out.push(fromMinutes(m))
  return out
}

export const SLOT_STEP_MIN = 30

/** End-picker times: the start grid plus 24:00 (shown as 12:00 AM, end of day). */
export function endTimeOptions(): string[] {
  return [...timeOptions(SLOT_STEP_MIN), '24:00']
}
const LAST_END_MIN = DAY_END_MIN - SLOT_STEP_MIN

export function sortSlots(slots: Slot[]): Slot[] {
  return [...slots].sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
}

function sameSlots(a: Slot[], b: Slot[]): boolean {
  return a.length === b.length && a.every((s, i) => s.start === b[i]?.start && s.end === b[i]?.end)
}

/** Replaces the hours of every day in `to` with those of `from` (turning empty days on). */
export function copyDay(weekly: Weekly, from: Weekday, to: Weekday[]): Weekly {
  const source = weekly[from].map((s) => ({ ...s }))
  const next = { ...weekly }
  for (const day of to) if (day !== from) next[day] = source.map((s) => ({ ...s }))
  return next
}

/** Other days whose hours already equal `from`'s (drives the "Same hours" state of 3:6744). */
export function daysMatching(weekly: Weekly, from: Weekday): Weekday[] {
  return WEEKDAYS.filter((d) => d !== from && sameSlots(weekly[d], weekly[from]))
}

/**
 * A start time is "in use" when it falls on or inside another slot, including the slot's end
 * (3:6140 greys 6:00 PM after a 3:00 – 6:00 PM block).
 */
export function startInUse(others: Slot[], time: string): boolean {
  const t = toMinutes(time)
  return others.some((s) => t >= toMinutes(s.start) && t <= toMinutes(s.end))
}

/** An end time is usable when it is after `start` and the resulting slot overlaps nothing. */
export function endUsable(others: Slot[], start: string, end: string): boolean {
  if (toMinutes(end) <= toMinutes(start)) return false
  return !others.some((s) => overlaps({ start, end }, s))
}

export function canAddSlot(others: Slot[], slot: Slot): boolean {
  return toMinutes(slot.end) > toMinutes(slot.start) && !others.some((s) => overlaps(slot, s))
}

/** First free two-hour block an hour after the last slot, as pre-filled in 3:6140. */
export function suggestSlot(others: Slot[]): Slot | null {
  const lastEnd = others.reduce((max, s) => Math.max(max, toMinutes(s.end)), 0)
  const start = Math.min(lastEnd + 60, LAST_END_MIN - SLOT_STEP_MIN)
  const options = [Math.min(start + 120, LAST_END_MIN), start + 60, start + SLOT_STEP_MIN]
  for (const end of options) {
    const slot = { start: fromMinutes(start), end: fromMinutes(end) }
    if (!startInUse(others, slot.start) && endUsable(others, slot.start, slot.end)) return slot
  }
  return null
}

/** Picks a valid end for `start`, preferring `preferred` (kept when still usable) then +2h. */
export function adjustEnd(others: Slot[], start: string, preferred: string): string | null {
  const times = endTimeOptions()
  if (endUsable(others, start, preferred)) return preferred
  const want = Math.min(toMinutes(start) + 120, DAY_END_MIN)
  const usable = times.filter((t) => endUsable(others, start, t))
  return usable.find((t) => toMinutes(t) >= want) ?? usable.at(-1) ?? null
}

/** Values restored by "Reset to recommended" (3:6514). */
export const RECOMMENDED_RULES: BookingRules = {
  breakMinutes: 15,
  noticeHours: 24,
  bookAheadDays: 30,
}
