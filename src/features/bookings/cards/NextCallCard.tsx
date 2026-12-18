import type { NextCall } from '../../../api/types'
import { Avatar } from '../../../components/ui/Avatar'
import { cn } from '../../../components/ui/cn'
import { getCallPhase, minutesSince, minutesUntil } from '../callTiming'
import { callTypeLabel, dayKey, formatDay, formatDuration, formatTime } from '../format'

export function NextCallCard({ next, now }: { next: NextCall; now: Date }) {
  const { call } = next
  const today = dayKey(call.startsAt) === dayKey(now)
  const ms = new Date(call.startsAt).getTime() - now.getTime()
  const start = new Date(call.startsAt)
  const phase = getCallPhase(now, start)
  const join = phase === 'join'
  const started = phase === 'started'
  const firstName = call.name.split(' ')[0]
  const when = today ? 'Today' : formatDay(call.startsAt)
  return (
    <section className="rounded-[14px] bg-neutral-900 p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex h-[22px] items-center rounded-full bg-neutral-800 px-2.5 text-[11px] leading-[14px] font-medium text-text-on-dark">
          {started ? 'Live now' : 'Next call'}
        </span>
        <span className="text-[12px] leading-[16px] font-medium text-text-on-dark">
          {started
            ? `Started ${minutesSince(now, start)} min ago`
            : join
              ? `in ${minutesUntil(now, start)} min`
              : `in ${formatDuration(ms)}`}
        </span>
      </div>
      <div className="mt-[14px] flex items-center gap-3">
        <Avatar initials={call.initial} size={40} tone="raised" alt={call.name} />
        <div>
          <div className="text-[15px] leading-[19px] font-semibold text-text-inverse">
            {call.name}
          </div>
          <div className="mt-[4px] text-[12px] leading-[16px] text-text-on-dark">
            {when} · {formatTime(call.startsAt)} · {callTypeLabel(call.type)} · {call.durationMin}{' '}
            min
          </div>
        </div>
      </div>
      {join || started ? (
        <button
          type="button"
          className={cn(
            'mt-[14px] h-[33px] w-full cursor-pointer rounded-control text-[13px] leading-[17px] font-semibold',
            started ? 'bg-danger-action text-text-inverse' : 'bg-surface-raised text-neutral-900',
          )}
        >
          {started ? 'Join now' : 'Join call'}
        </button>
      ) : (
        <button
          type="button"
          disabled
          className="mt-[14px] h-[33px] w-full cursor-not-allowed rounded-control bg-neutral-800 text-[13px] leading-[17px] font-semibold text-text-on-dark"
        >
          Opens at {formatTime(next.joinOpensAt)}
        </button>
      )}
      <p className="mt-[14px] text-[11px] leading-[14px] text-text-muted">
        {started
          ? `${firstName} is waiting for you.`
          : join
            ? `Check your camera and mic in the lobby before ${firstName} joins.`
            : `You can join ${next.joinWindowMinutes} minutes before the call.`}
      </p>
    </section>
  )
}
