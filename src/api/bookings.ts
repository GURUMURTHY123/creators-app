import { delay, load, save } from './client'
import { SEED_DASHBOARD } from './seed'
import type { Call, Dashboard, NextCall } from './types'

const KEY = 'dashboard'
const JOIN_WINDOW_MINUTES = 10

/** Mock-API operations run one at a time, so Undo can never overtake the decline it undoes. */
let queue: Promise<unknown> = Promise.resolve()
function serial<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task)
  queue = run.catch(() => undefined)
  return run
}

function read(): Dashboard {
  return load<Dashboard>(KEY, SEED_DASHBOARD)
}

function sortCalls(calls: Call[]): Call[] {
  return [...calls].sort((a, b) => a.startsAt.localeCompare(b.startsAt))
}

function withNextCall(d: Dashboard): Dashboard {
  const call = d.upcoming.find((c) => c.status === 'upcoming')
  const nextCall: NextCall | null = call
    ? {
        call,
        joinWindowMinutes: JOIN_WINDOW_MINUTES,
        joinOpensAt: new Date(
          new Date(call.startsAt).getTime() - JOIN_WINDOW_MINUTES * 60_000,
        ).toISOString(),
      }
    : null
  return { ...d, nextCall }
}

function write(d: Dashboard): Dashboard {
  const next = withNextCall({ ...d, upcoming: sortCalls(d.upcoming) })
  save(KEY, next)
  return next
}

export function getDashboard(): Promise<Dashboard> {
  return serial(async () => {
    await delay()
    return withNextCall(read())
  })
}

/** Pure transition shared by the API and the optimistic cache update. */
export function applyAccept(d: Dashboard, id: string): Dashboard {
  const req = d.requests.find((r) => r.id === id)
  if (req?.status !== 'pending') return withNextCall(d)
  const call: Call = {
    id: `call-${req.id}`,
    name: req.fanName,
    initial: req.fanInitial,
    type: req.type,
    durationMin: req.durationMin,
    price: req.price,
    startsAt: req.startsAt,
    endsAt: req.endsAt,
    status: 'upcoming',
  }
  return withNextCall({
    ...d,
    requests: d.requests.map((r) => (r.id === id ? { ...r, status: 'accepted' as const } : r)),
    upcoming: sortCalls([...d.upcoming, call]),
  })
}

export interface DeclineOptions {
  note?: string
  sendBookingLink?: boolean
}

export function applyDecline(
  d: Dashboard,
  id: string,
  reason: string,
  options: DeclineOptions = {},
): Dashboard {
  const req = d.requests.find((r) => r.id === id)
  return {
    ...d,
    requests: d.requests.map((r) =>
      r.id === id
        ? {
            ...r,
            status: 'declined' as const,
            declineReason: reason,
            declineNote: options.note,
            sentBookingLink: options.sendBookingLink,
            prevLastDecline: d.lastDecline,
          }
        : r,
    ),
    lastDecline: req ? { name: req.fanName, amount: req.price } : d.lastDecline,
  }
}

/** Puts a declined request back into the pending list (toast Undo). */
export function applyUndoDecline(d: Dashboard, id: string): Dashboard {
  const req = d.requests.find((r) => r.id === id)
  if (req?.status !== 'declined') return d
  return {
    ...d,
    requests: d.requests.map((r) =>
      r.id === id
        ? {
            ...r,
            status: 'pending' as const,
            declineReason: undefined,
            declineNote: undefined,
            sentBookingLink: undefined,
            prevLastDecline: undefined,
          }
        : r,
    ),
    lastDecline: req.prevLastDecline ?? null,
  }
}

export function undoDeclineRequest(id: string): Promise<Dashboard> {
  return serial(async () => {
    await delay()
    return write(applyUndoDecline(read(), id))
  })
}

export function acceptRequest(id: string): Promise<Dashboard> {
  return serial(async () => {
    await delay()
    return write(applyAccept(read(), id))
  })
}

export function declineRequest(
  id: string,
  reason: string,
  options: DeclineOptions = {},
): Promise<Dashboard> {
  return serial(async () => {
    await delay()
    return write(applyDecline(read(), id, reason, options))
  })
}

export function cancelAllCalls(): Promise<Dashboard> {
  return serial(async () => {
    await delay()
    const d = read()
    return write({
      ...d,
      upcoming: d.upcoming.map((c) => ({ ...c, status: 'cancelled' as const })),
    })
  })
}

export async function getSetupDone(): Promise<boolean> {
  await delay()
  return load<boolean>('setup-done', false)
}

export async function completeSetup(): Promise<void> {
  await delay()
  save('setup-done', true)
}
