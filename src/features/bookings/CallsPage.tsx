import { useCallback, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import type { Call } from '../../api/types'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/ui/Icon'
import { Spinner } from '../../components/ui/Spinner'
import BookingsIntro from './BookingsIntro'
import { AgentNoteCard } from './cards/AgentNoteCard'
import { BookingLinkCard } from './cards/BookingLinkCard'
import { FansBrandsToggle } from './cards/FansBrandsToggle'
import { NextCallCard } from './cards/NextCallCard'
import { RequestCard } from './cards/RequestCard'
import { StatCard } from './cards/StatCard'
import { SummaryCards } from './cards/SummaryCards'
import { UpcomingCallRow } from './cards/UpcomingCallRow'
import { FloatingBookingLink } from './FloatingBookingLink'
import { DeclineModal } from './DeclineModal'
import { MoreMenu } from './MoreMenu'
import { PageHeader } from './PageHeader'
import {
  useAcceptRequest,
  useCancelAll,
  useDashboard,
  useDeclineRequest,
  useSetupDone,
  useUndoDecline,
} from './queries'
import { RefundNudge } from './RefundNudge'
import { RequestPanel } from './RequestPanel'
import { getCallPhase } from './callTiming'
import { useNow } from './useNow'
import { cn } from '../../components/ui/cn'
import { VARIANTS, type PageVariant } from './variants'

function SectionHead({ title, count, hint }: { title: string; count: number; hint?: string }) {
  return (
    <div className="flex items-center gap-2 max-xl:flex-wrap max-xl:gap-y-1">
      <h2 className="text-[11px] leading-[14px] font-semibold tracking-[0.6px] text-text-secondary">
        {title}
      </h2>
      <span className="inline-flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-surface-sunken px-[7px] text-[11px] leading-[14px] font-semibold text-neutral-900">
        {count}
      </span>
      {hint && <span className="text-[12px] leading-4 text-text-muted max-md:w-full md:ml-auto">{hint}</span>}
    </div>
  )
}

// Decision: the design draws no per-call details view, so Details has no destination and does nothing.
const noopCall = (_call: Call) => {}

export default function CallsPage() {
  const navigate = useNavigate()
  const now = useNow()
  const setup = useSetupDone()
  const dashboard = useDashboard()
  const accept = useAcceptRequest()
  const decline = useDeclineRequest()
  const undo = useUndoDecline()
  const cancelAll = useCancelAll()
  const [panelId, setPanelId] = useState<string | null>(null)
  const [declineId, setDeclineId] = useState<string | null>(null)
  const [nudge, setNudge] = useState<{ id: string; name: string; amount: number } | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuAnchor = useRef<HTMLElement | null>(null)
  const dismissNudge = useCallback(() => setNudge(null), [])

  if (setup.isPending || dashboard.isPending) {
    return (
      <div className="flex h-full items-center justify-center text-text-secondary">
        <Spinner size={24} />
      </div>
    )
  }
  if (!setup.data) return <BookingsIntro />
  if (!dashboard.data) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-[14px] text-text-secondary">
        <p>Couldn’t load your bookings.</p>
        <Button variant="secondary" onClick={() => void dashboard.refetch()}>
          Retry
        </Button>
      </div>
    )
  }

  const d = dashboard.data
  const pending = d.requests.filter((r) => r.status === 'pending')
  const upcoming = d.upcoming.filter((c) => c.status === 'upcoming')
  const panelRequest = pending.find((r) => r.id === panelId) ?? null
  const declineRequest = pending.find((r) => r.id === declineId) ?? null
  const nextId = d.nextCall?.call.id
  const phase = d.nextCall ? getCallPhase(now, new Date(d.nextCall.call.startsAt)) : 'later'
  const variant: PageVariant = menuOpen
    ? 'menu'
    : nudge
      ? 'afterDecline'
      : declineRequest
        ? 'decline'
        : panelRequest
          ? 'details'
          : phase === 'join' || phase === 'started'
            ? phase
            : 'landing'
  const v = VARIANTS[variant]

  return (
    <div className="px-4 pt-6 pb-10 md:px-[34px] md:pt-8 xl:pr-10">
      <PageHeader
        title="Bookings"
        subtitle="Manage 1:1 call requests from fans and brands, and your upcoming calls."
        action={
          <div className="flex items-center gap-3 max-md:flex-col max-md:items-stretch">
            <Button
              variant="secondary"
              icon="calendar"
              onClick={() => navigate('/bookings/availability')}
              className="gap-2.5! px-[19px]! max-md:whitespace-normal"
            >
              Manage availability &amp; Pricing
            </Button>
            {v.audienceToggle && (
              // No brand-call flow is designed; the button is shown for the frame only.
              <Button variant="primary" icon="handshake" className="gap-2! px-[18px]!">
                Schedule a brand call
              </Button>
            )}
          </div>
        }
      />

      {v.showStats && (
        <div className={cn('w-full xl:w-[1093px]', v.topGap === 24 ? 'mt-6' : 'mt-8')}>
          <div className="grid grid-cols-2 gap-3 md:gap-[25px] xl:grid-cols-4">
            {d.stats.map((s) => (
              <StatCard key={s.id} stat={s} />
            ))}
          </div>
          <hr className="mt-[24px] border-neutral-100" />
        </div>
      )}

      <div
        className={cn('grid grid-cols-1 gap-6 xl:grid-cols-[736px_340px]', v.topGap === 24 ? 'mt-6' : 'mt-8')}
      >
        <div className="min-w-0">
          <div
            className={cn(
              'flex items-center pr-[2.4px]',
              v.audienceToggle ? 'justify-between' : 'justify-end',
            )}
          >
            {v.audienceToggle && <FansBrandsToggle />}
            <button
              type="button"
              className={cn(
                'inline-flex cursor-pointer items-center gap-2 font-medium text-text-primary max-md:min-h-11',
                v.compact ? 'text-[13px] leading-[17px]' : 'text-[14px] leading-[18px]',
              )}
            >
              Past calls
              <Icon name="caret-right" size={8.25} />
            </button>
          </div>

          <div className={v.compact ? 'mt-5' : 'mt-6'}>
            <SectionHead
              title="NEEDS YOUR RESPONSE"
              count={pending.length}
              hint="Unanswered requests expire after 48h, or 2h before the call"
            />
            <div className="mt-3 flex flex-col gap-3">
              {pending.map((r) => (
                <RequestCard
                  key={r.id}
                  request={r}
                  accepting={accept.isPending && accept.variables === r.id}
                  onAccept={(req) => accept.mutate(req.id)}
                  onDecline={(req) => setDeclineId(req.id)}
                  onViewDetails={(req) => setPanelId(req.id)}
                  avatar={v.avatar}
                  showQuote={v.showQuote}
                  showSlotConflict={v.showSlotConflict}
                  selected={variant === 'details' && r.id === panelId}
                  acceptIcon={v.acceptIcon}
                />
              ))}
            </div>
          </div>

          <div className={v.compact ? 'mt-5' : 'mt-6'}>
            <SectionHead title="UPCOMING" count={upcoming.length} />
            <div className="relative mt-3 rounded-[14px] border border-border-default px-5">
              {upcoming.map((c, i) => (
                <div
                  key={c.id}
                  className={i > 0 ? '-mx-5 border-t border-border-default px-5' : undefined}
                >
                  <UpcomingCallRow
                    call={c}
                    now={now}
                    isNext={c.id === nextId}
                    onMore={(_call, anchor) => {
                      menuAnchor.current = anchor
                      setMenuOpen(true)
                    }}
                    onDetails={noopCall}
                    avatar={v.avatar}
                  />
                </div>
              ))}
              <MoreMenu
                anchor={menuAnchor}
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                onCancelAll={() => {
                  cancelAll.mutate()
                  setMenuOpen(false)
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4 xl:self-start">
          {v.showSummary && (
            <SummaryCards
              fanRequests={pending.length}
              brandRequests={d.summary.needsResponseBrands}
              upcomingThisWeek={d.summary.upcomingThisWeek}
              nextStartsAt={d.nextCall?.call.startsAt}
              now={now}
              earned={d.summary.earnedThisMonth}
              earnedDeltaPct={d.summary.earnedDeltaPct}
              earnedComparedTo={d.summary.earnedComparedTo}
            />
          )}
          {d.nextCall && <NextCallCard next={d.nextCall} now={now} />}
          <AgentNoteCard note={d.agentNote} />
          {v.linkCard && <BookingLinkCard link={d.bookingLink} />}
        </div>
      </div>

      <RequestPanel
        request={panelRequest}
        onClose={() => setPanelId(null)}
        onAccept={(req) => {
          accept.mutate(req.id)
          setPanelId(null)
        }}
        onDecline={(req) => {
          setPanelId(null)
          setDeclineId(req.id)
        }}
      />
      <DeclineModal
        request={declineRequest}
        onClose={() => setDeclineId(null)}
        onConfirm={(req, reason, note, sendBookingLink) => {
          decline.mutate({ id: req.id, reason, note: note || undefined, sendBookingLink })
          setDeclineId(null)
          setNudge({ id: req.id, name: req.fanName, amount: req.price })
        }}
      />
      {v.linkPill && <FloatingBookingLink link={d.bookingLink} />}
      {nudge && (
        <RefundNudge
          key={nudge.id}
          name={nudge.name}
          amount={nudge.amount}
          onDismiss={dismissNudge}
          onUndo={() => {
            undo.mutate(nudge.id)
            setNudge(null)
          }}
        />
      )}
    </div>
  )
}
