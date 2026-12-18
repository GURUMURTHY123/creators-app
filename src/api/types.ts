export type Weekday =
  'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday'

export const WEEKDAYS: Weekday[] = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
]

export type CallType = 'video' | 'voice'
export type RequestSource = 'fan' | 'brand'

export interface User {
  email: string
  name: string
  initials: string
  /** Public website, e.g. `creators.app/aanya`. */
  website: string
}

export interface Profile {
  firstName: string
  lastName: string
  username: string
  /** Data URL of the cropped photo, or null when none was added. */
  photo: string | null
}

export interface Stat {
  id: 'streams' | 'video' | 'audio' | 'bookings'
  label: string
  value: number
  /** Change from last week. */
  delta: number
}

export interface Request {
  id: string
  source: RequestSource
  fanName: string
  fanInitial: string
  handle: string
  /** "First-time booking" or "Booked 2 calls before". */
  history: string
  /** "Fan since Aug 2026" (side panel). */
  sinceLabel?: string
  /** Possessive pronoun for copy such as "Priya gets her ₹1,500"; falls back to "their". */
  pronoun?: string
  type: CallType
  durationMin: number
  /** Rupees, held until accepted. */
  price: number
  /** ISO with offset. */
  startsAt: string
  endsAt: string
  respondInHours: number
  /** Other requests competing for the same slot. */
  otherRequestsForSlot: number
  message: string
  status: 'pending' | 'accepted' | 'declined'
  declineReason?: string
  declineNote?: string
  sentBookingLink?: boolean
  /** `lastDecline` as it was before this decline, so Undo can restore it exactly. */
  prevLastDecline?: { name: string; amount: number } | null
}

export interface Call {
  id: string
  name: string
  initial: string
  type: CallType
  durationMin: number
  price: number
  startsAt: string
  endsAt: string
  status: 'upcoming' | 'cancelled'
}

export interface NextCall {
  call: Call
  /** ISO time the join window opens (10 minutes before). */
  joinOpensAt: string
  joinWindowMinutes: number
}

export interface AgentNote {
  brands: string[]
  count: number
}

export interface DashboardSummary {
  needsResponse: number
  needsResponseFans: number
  needsResponseBrands: number
  upcomingThisWeek: number
  earnedThisMonth: number
  earnedDeltaPct: number
  earnedComparedTo: string
}

export interface Dashboard {
  stats: Stat[]
  requests: Request[]
  upcoming: Call[]
  nextCall: NextCall | null
  agentNote: AgentNote
  summary: DashboardSummary
  bookingLink: string
  /** Refunded amount and name after the latest decline (C32 nudge). */
  lastDecline: { name: string; amount: number } | null
}

export interface Slot {
  /** 24h "HH:mm". */
  start: string
  end: string
}

export interface DateRange {
  id: string
  /** ISO dates (yyyy-mm-dd), inclusive. */
  start: string
  end: string
  reason: string
}

export interface BookingRules {
  breakMinutes: number
  noticeHours: number
  bookAheadDays: number
}

export interface Availability {
  timezone: string
  weekly: Record<Weekday, Slot[]>
  unavailable: DateRange[]
  rules: BookingRules
  barter: { available: boolean; followerLimit: number }
}
