import { useState } from 'react'
import { DEMO_NOW } from '../../api/seed'
import { useNow, setDemoOffset } from './useNow'

// The demo call (Kabir) starts at 4:00 PM IST; offsets jump the demo clock relative to it.
const CALL_START = new Date('2026-10-05T16:00:00+05:30').getTime()
const BASE = new Date(DEMO_NOW).getTime()
const jumpTo = (minutesBeforeStart: number) =>
  setDemoOffset(CALL_START - minutesBeforeStart * 60_000 - BASE)

const OPTIONS: { label: string; run: () => void }[] = [
  { label: 'Call in 30 min', run: () => jumpTo(30) },
  { label: 'Call in 10 min', run: () => jumpTo(10) },
  { label: 'Call started', run: () => jumpTo(-2) },
  { label: 'Reset', run: () => setDemoOffset(0) },
]

/**
 * Demo aid, not part of the design: jumps the demo clock so the join-window and call-started
 * states can be seen. Collapsed to a small pill bottom-right; hidden when `?shots` is in the URL.
 */
export function DemoTimeControl() {
  const [open, setOpen] = useState(false)
  useNow()
  if (new URLSearchParams(window.location.search).has('shots')) return null
  return (
    <div className="fixed right-3 bottom-3 z-40 text-[11px] leading-[14px]">
      {open ? (
        <div className="flex flex-col gap-1 rounded-[10px] border border-border-default bg-surface-raised p-2 shadow-popover">
          <div className="flex items-center justify-between gap-4 px-1 font-semibold text-text-secondary">
            Demo time
            <button
              type="button"
              aria-label="Collapse demo time"
              onClick={() => setOpen(false)}
              className="cursor-pointer"
            >
              ✕
            </button>
          </div>
          {OPTIONS.map((o) => (
            <button
              key={o.label}
              type="button"
              onClick={o.run}
              className="cursor-pointer rounded-[6px] px-2 py-1 text-left font-medium text-text-primary hover:bg-surface-sunken"
            >
              {o.label}
            </button>
          ))}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer rounded-full border border-border-default bg-surface-raised px-2 py-[3px] font-medium text-text-muted opacity-70 hover:opacity-100"
        >
          Demo time
        </button>
      )}
    </div>
  )
}
