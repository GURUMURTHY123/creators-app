import type { Call } from '../../../api/types'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Icon } from '../../../components/ui/Icon'
import { cn } from '../../../components/ui/cn'
import { callTypeLabel, dateParts, formatDuration, formatRupees, formatTimeRange } from '../format'
import { getCallPhase, minutesUntil } from '../callTiming'
import { Avatar } from '../../../components/ui/Avatar'
import { PhotoAvatar } from './PhotoAvatar'

export interface UpcomingCallRowProps {
  call: Call
  now: Date
  /** The next call shows a "Starts in …" pill instead of Details. */
  isNext: boolean
  onMore: (call: Call, anchor: HTMLElement) => void
  onDetails: (call: Call) => void
  avatar?: 'photo' | 'letter'
}

export function UpcomingCallRow({
  call,
  now,
  isNext,
  onMore,
  onDetails,
  avatar = 'photo',
}: UpcomingCallRowProps) {
  const { today, weekday, day } = dateParts(call.startsAt, now)
  const start = new Date(call.startsAt)
  const phase = isNext ? getCallPhase(now, start) : 'later'
  const startsIn = new Date(call.startsAt).getTime() - now.getTime()
  return (
    <div className="flex items-center gap-3 py-4 pr-[7.7px] max-md:flex-wrap md:gap-4">
      <div
        className={cn(
          'flex size-[54px] shrink-0 flex-col items-center rounded-[10px] pt-2',
          today ? 'bg-neutral-900' : 'bg-surface-sunken',
        )}
      >
        <span
          className={cn(
            'text-[10px] leading-[13px] font-semibold tracking-[0.5px]',
            today ? 'text-text-on-dark' : 'text-text-muted',
          )}
        >
          {today ? 'TODAY' : weekday}
        </span>
        <span
          className={cn(
            'mt-[1.8px] text-[18px] leading-[23px] font-semibold',
            today ? 'text-text-inverse' : 'text-neutral-900',
          )}
        >
          {day}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 items-start gap-2 max-md:basis-[calc(100%-66px)]">
        {avatar === 'letter' ? (
          <Avatar initials={call.initial} size={24} alt={call.name} />
        ) : (
          <PhotoAvatar name={call.name} initial={call.initial} />
        )}
        <div className="min-w-0">
          <div className="text-[14px] leading-[18px] font-semibold text-neutral-900">
            {call.name}
          </div>
          <div className="mt-1 flex items-center gap-[7px] text-[13px] leading-[17px] text-text-secondary">
            <span className="flex w-[14px] shrink-0 justify-center">
              <Icon name={call.type === 'video' ? 'video-camera' : 'phone'} />
            </span>
            <span className="md:truncate">
              {formatTimeRange(call.startsAt, call.endsAt)} · {callTypeLabel(call.type)} ·{' '}
              {call.durationMin} min · {formatRupees(call.price)}
            </span>
          </div>
        </div>
      </div>
      <div className="contents max-md:flex max-md:w-full max-md:items-center max-md:justify-between max-md:pl-[66px]">
        {phase === 'join' && (
          <>
            <span className="inline-flex h-7 shrink-0 items-center gap-[7px] rounded-full bg-starts-soon-bg px-[11px] text-caption font-medium whitespace-nowrap text-success-toast">
              <Icon name="clock" />
              Starts in {minutesUntil(now, start)} min
            </span>
            <Button variant="primary" size="sm" icon="video-camera" className="gap-2! px-[15px]!">
              Join
            </Button>
          </>
        )}
        {phase === 'started' && (
          <>
            <span className="inline-flex h-7 shrink-0 items-center gap-[6px] rounded-full bg-live-bg px-[10px] text-caption font-medium whitespace-nowrap text-live-text">
              <span className="size-[6px] rounded-full bg-danger-action" />
              Live
            </span>
            <Button variant="danger" size="sm" icon="video-camera" className="gap-2! px-[15px]!">
              Join now
            </Button>
          </>
        )}
        {phase !== 'join' &&
          phase !== 'started' &&
          (isNext ? (
            <Badge tone="white" size="md" icon="clock">
              {startsIn > 0 ? `Starts in ${formatDuration(startsIn)}` : 'Starting now'}
            </Badge>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => onDetails(call)}>
              Details
            </Button>
          ))}
        <button
          type="button"
          aria-label={`More options for ${call.name}`}
          onClick={(e) => onMore(call, e.currentTarget)}
          className="ml-[10px] w-[16.33px] cursor-pointer max-md:size-11 max-md:-mr-2 text-[16px] leading-[21px] font-bold text-text-primary"
        >
          ⋯
        </button>
      </div>
    </div>
  )
}
