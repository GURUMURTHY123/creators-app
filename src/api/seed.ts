import type { Availability, Dashboard, User } from './types'
import { DEMO } from './demo'

/**
 * Fixed "today" for the demo: Monday 5 Oct 2026, 1:45 PM IST (Kabir's call is in 2h 15m).
 * Oct 8 2026 is a Thursday, matching the design's "Thu, Oct 8".
 */
export const DEMO_NOW = '2026-10-05T13:45:00+05:30'

/** Existing demo user shown in the sidebar (3:3860). */
export const SEED_USER: User = {
  email: 'karinadang.design@gmail.com',
  name: 'Karina Dang',
  initials: 'KD',
  website: 'creators.app/aanya',
}

export const SEED_DASHBOARD: Dashboard = {
  stats: [
    { id: 'streams', label: 'Total live streams', value: 1000, delta: 12 },
    { id: 'video', label: 'Total video calls', value: 1000, delta: 12 },
    { id: 'audio', label: 'Total audio calls', value: 1000, delta: 12 },
    { id: 'bookings', label: 'Total bookings', value: 1000, delta: 12 },
  ],
  requests: [
    {
      id: 'req-priya',
      source: 'fan',
      fanName: 'Priya Sharma',
      fanInitial: 'P',
      handle: '@priya.wellness',
      history: 'First-time booking',
      sinceLabel: 'Fan since Aug 2026',
      pronoun: 'her',
      type: 'video',
      durationMin: 30,
      price: 1500,
      startsAt: '2026-10-08T16:00:00+05:30',
      endsAt: '2026-10-08T16:30:00+05:30',
      respondInHours: 22,
      otherRequestsForSlot: 1,
      message:
        'Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.',
      status: 'pending',
    },
    {
      id: 'req-rohan',
      source: 'fan',
      fanName: 'Rohan Mehta',
      fanInitial: 'R',
      handle: '@rohan.lifts',
      history: 'Booked 2 calls before',
      type: 'voice',
      durationMin: 15,
      price: 800,
      startsAt: '2026-10-09T11:00:00+05:30',
      endsAt: '2026-10-09T11:15:00+05:30',
      respondInHours: 40,
      otherRequestsForSlot: 0,
      message: 'Quick fitness Q&A, following up on your last reel.',
      status: 'pending',
    },
  ],
  upcoming: [
    {
      id: 'call-kabir',
      name: 'Kabir Singh',
      initial: 'K',
      type: 'video',
      durationMin: 30,
      price: 1500,
      startsAt: '2026-10-05T16:00:00+05:30',
      endsAt: '2026-10-05T16:30:00+05:30',
      status: 'upcoming',
    },
    {
      id: 'call-ananya',
      name: 'Ananya Rao',
      initial: 'A',
      type: 'voice',
      durationMin: 15,
      price: 800,
      startsAt: '2026-10-07T18:00:00+05:30',
      endsAt: '2026-10-07T18:15:00+05:30',
      status: 'upcoming',
    },
    {
      id: 'call-meera',
      name: 'Meera Iyer',
      initial: 'M',
      type: 'video',
      durationMin: 30,
      price: 1500,
      startsAt: '2026-10-10T12:00:00+05:30',
      endsAt: '2026-10-10T12:30:00+05:30',
      status: 'upcoming',
    },
  ],
  nextCall: null,
  agentNote: { brands: ['Zomato', 'Lenskart'], count: 2 },
  summary: {
    needsResponse: 4,
    needsResponseFans: 2,
    needsResponseBrands: 2,
    upcomingThisWeek: 5,
    earnedThisMonth: 24300,
    earnedDeltaPct: 18,
    earnedComparedTo: 'September',
  },
  bookingLink: 'creator.link/aisha',
  lastDecline: null,
}

export const SEED_AVAILABILITY: Availability = {
  timezone: 'Asia/Kolkata (IST)',
  weekly: {
    monday: [
      { start: '10:00', end: '13:00' },
      { start: '15:00', end: '18:00' },
    ],
    tuesday: [
      { start: '10:00', end: '13:00' },
      { start: '14:00', end: '18:00' },
    ],
    wednesday: [{ start: '10:00', end: '18:00' }],
    thursday: [
      { start: '11:00', end: '13:00' },
      { start: '14:00', end: '18:00' },
    ],
    friday: [{ start: '10:00', end: '16:00' }],
    saturday: [{ start: '11:00', end: '14:00' }],
    sunday: [],
  },
  unavailable: [
    { id: 'unavail-oct-15', start: '2026-10-15', end: '2026-10-18', reason: 'Travelling' },
  ],
  rules: { breakMinutes: 15, noticeHours: 24, bookAheadDays: 30 },
  barter: { available: true, followerLimit: 10000 },
}

/** Usernames already taken in the demo. */
export const TAKEN_USERNAMES = [DEMO.takenUsername, 'aanya']
