import { useMemo, useSyncExternalStore } from 'react'
import { getDemoOffsetMs, setDemoOffsetMs } from '../../api/demo'
import { DEMO_NOW } from '../../api/seed'

const TICK_MS = 30_000
const BASE = new Date(DEMO_NOW).getTime()

// Demo time = fixed base + stored offset, advancing in 30s steps from when the offset was set.
let offset = getDemoOffsetMs()
let anchor = Date.now()
let current = compute()
const listeners = new Set<() => void>()
let timer: ReturnType<typeof setInterval> | undefined

function compute(): number {
  const elapsed = Math.floor((Date.now() - anchor) / TICK_MS) * TICK_MS
  return BASE + offset + elapsed
}

function refresh() {
  const next = compute()
  if (next === current) return
  current = next
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  timer ??= setInterval(refresh, TICK_MS / 2)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0 && timer) {
      clearInterval(timer)
      timer = undefined
    }
  }
}

/** Jump the demo clock: `ms` is added to the fixed demo "now". 0 resets. */
export function setDemoOffset(ms: number): void {
  offset = ms
  anchor = Date.now()
  setDemoOffsetMs(ms)
  current = compute()
  listeners.forEach((l) => l())
}

export function useNow(): Date {
  const ms = useSyncExternalStore(subscribe, () => current)
  return useMemo(() => new Date(ms), [ms])
}
