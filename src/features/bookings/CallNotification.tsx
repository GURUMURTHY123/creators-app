import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import { useDashboard, useSetupDone } from './queries'
import { getCallPhase, minutesUntil } from './callTiming'
import { callTypeLabel } from './format'
import { useNow } from './useNow'

const SNOOZE_MS = 5 * 60_000

/**
 * Global call notification (C51 "STARTS IN 10 MIN", C51b "LIVE NOW"): top-right card, 360 wide,
 * 24px from the viewport edges. Shown on every bookings page from 30 min before the call.
 */
export function CallNotification() {
  const now = useNow()
  const setup = useSetupDone()
  const dashboard = useDashboard()
  // Dismissals are per call and phase, so the "live" card still appears after dismissing "soon".
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())
  const [snooze, setSnooze] = useState<{ key: string; until: number } | null>(null)

  const call = dashboard.data?.nextCall?.call
  if (!setup.data || !call) return null
  const start = new Date(call.startsAt)
  const phase = getCallPhase(now, start)
  if (phase === 'later') return null
  const live = phase === 'started'
  const key = `${call.id}:${live ? 'live' : 'soon'}`
  if (dismissed.has(key)) return null
  if (snooze?.key === key && now.getTime() < snooze.until) return null
  const dismiss = () => setDismissed((s) => new Set(s).add(key))
  const mins = minutesUntil(now, start)

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-6 right-6 z-50 w-[360px] max-w-[calc(100vw-32px)] rounded-[16px] border border-border-default bg-surface-raised p-[16px] shadow-notification max-sm:right-4"
    >
      <div className="flex gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-sunken text-[15px] leading-[19px] font-semibold text-text-primary">
          {call.initial}
        </span>
        <div className="min-w-0 flex-1 pr-6">
          {live ? (
            <div className="flex items-center gap-[6px] text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-live-text">
              <span className="size-2 rounded-full bg-danger-action" />
              LIVE NOW
            </div>
          ) : (
            <div className="text-[11px] leading-[14px] font-semibold tracking-[0.4px] text-text-secondary">
              STARTS IN {mins} MIN
            </div>
          )}
          <div className="mt-[4px] text-[15px] leading-[19px] font-semibold text-neutral-900">
            {live
              ? `${call.name.split(' ')[0]} is waiting — your call has started`
              : `Your call with ${call.name.split(' ')[0]} is coming up`}
          </div>
          <div className="mt-[4px] text-[12px] leading-[16px] text-text-secondary">
            {call.name} · {callTypeLabel(call.type)} · {call.durationMin} min
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-label="Close notification"
        onClick={dismiss}
        className="absolute top-[14px] right-[16px] cursor-pointer text-[13px] leading-[17px] font-medium text-text-muted"
      >
        ✕
      </button>
      <div className="mt-3 grid grid-cols-[159fr_158fr] gap-[9px]">
        {live ? (
          <>
            <Button
              variant="secondary"
              size="sm"
              className="h-[34px]! rounded-[10px]!"
              onClick={dismiss}
            >
              Dismiss
            </Button>
            <Button variant="danger" size="sm" className="h-[33px]!">
              Join now
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="secondary"
              size="sm"
              className="h-[34px]! rounded-[10px]!"
              onClick={() => setSnooze({ key, until: now.getTime() + SNOOZE_MS })}
            >
              Remind me in 5 min
            </Button>
            <Button variant="primary" size="sm" className="h-[33px]!">
              Open lobby
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
