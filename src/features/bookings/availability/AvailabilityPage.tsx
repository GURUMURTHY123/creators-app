import { useEffect, useState } from 'react'
import { Link, useBlocker } from 'react-router'
import { Button } from '../../../components/ui/Button'
import { FieldMessage } from '../../../components/ui/FieldMessage'
import { Icon } from '../../../components/ui/Icon'
import { Select } from '../../../components/ui/Select'
import { Spinner } from '../../../components/ui/Spinner'
import { Toast } from '../../../components/ui/Toast'
import { FloatingBookingLink } from '../FloatingBookingLink'
import { PageHeader } from '../PageHeader'
import { useDashboard } from '../queries'
import { AvailabilityTabs } from './AvailabilityTabs'
import { BarterCard, BookingRules } from './BookingRules'
import { UnavailableDays } from './UnavailableDays'
import { UnavailableDaysModal } from './UnavailableDaysModal'
import { UnsavedChangesModal } from './UnsavedChangesModal'
import { useAvailabilityDraft } from './useAvailabilityDraft'
import { WeeklyHours } from './WeeklyHours'

export default function AvailabilityPage() {
  const { draft, setDraft, dirty, save, saving, discard } = useAvailabilityDraft()
  const { data: dashboard } = useDashboard()
  const [adding, setAdding] = useState(false)
  const [savedToast, setSavedToast] = useState(false)
  const [saveError, setSaveError] = useState(false)

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      dirty && currentLocation.pathname !== nextLocation.pathname,
  )
  const blocked = blocker.state === 'blocked'
  const toPricing = blocked && blocker.location.pathname === '/bookings/pricing'

  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  useEffect(() => {
    if (!savedToast) return
    const t = window.setTimeout(() => setSavedToast(false), 4000)
    return () => window.clearTimeout(t)
  }, [savedToast])

  // Frames draw the tabs row (and "Availability & pricing") only behind the C27/C41/C42 modals.
  const showTabs = adding || blocked

  const saveDraft = async () => {
    setSaveError(false)
    try {
      await save()
      setSavedToast(true)
      return true
    } catch {
      setSaveError(true)
      return false
    }
  }

  if (!draft) {
    return (
      <div className="flex h-full items-center justify-center text-text-secondary">
        <Spinner size={20} />
      </div>
    )
  }

  return (
    <div className="px-4 pt-6 pb-28 md:px-[34px] md:pt-7 xl:pr-10">
      <div className="flex items-center justify-between">
        <Link
          to="/bookings"
          className="flex w-fit items-center gap-2 max-md:min-h-11 text-[13px] leading-[17px] font-medium text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          <Icon name="arrow-left" />
          Bookings
        </Link>
        {!showTabs && (
          <Link
            to="/bookings/pricing"
            className="text-[13px] leading-[17px] font-medium text-text-secondary max-md:flex max-md:min-h-11 max-md:items-center hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            Pricing
          </Link>
        )}
      </div>
      <div className="mt-6">
        <PageHeader
          title={showTabs ? 'Availability & pricing' : 'Availability'}
          subtitle="Set when people can book you, and what your calls cost."
          action={
            <div className="flex items-center gap-[12.5px] max-md:flex-wrap">
              <Select
                icon="globe"
                aria-label="Timezone"
                value={draft.timezone}
                onChange={(e) => setDraft((d) => ({ ...d, timezone: e.target.value }))}
                options={[{ value: draft.timezone, label: draft.timezone }]}
                wrapperClassName="w-[179px]"
                className="h-[38px]! pl-[36px]! text-[13px]"
              />
              <Button
                variant="primary"
                disabled={!dirty || saving}
                className={
                  saving ? 'disabled:bg-text-primary! disabled:text-text-inverse!' : undefined
                }
                onClick={() => void saveDraft()}
              >
                {saving ? 'Saving…' : 'Save availability'}
              </Button>
            </div>
          }
        />
      </div>
      {saveError && (
        <FieldMessage tone="error" className="mt-3 justify-end">
          Couldn’t save your availability. Your changes are still here, so try again.
        </FieldMessage>
      )}
      {showTabs && (
        <div className="mt-6">
          <AvailabilityTabs active="availability" />
        </div>
      )}
      <div className="mt-6 grid grid-cols-1 items-start gap-6 xl:grid-cols-[715px_359px] xl:gap-x-[25px]">
        <WeeklyHours
          weekly={draft.weekly}
          onChange={(weekly) => setDraft((d) => ({ ...d, weekly }))}
        />
        <div className="flex min-w-0 flex-col gap-[17px]">
          <UnavailableDays
            ranges={draft.unavailable}
            onRemove={(id) =>
              setDraft((d) => ({ ...d, unavailable: d.unavailable.filter((r) => r.id !== id) }))
            }
            onAdd={() => setAdding(true)}
          />
          <BookingRules
            rules={draft.rules}
            onChange={(rules) => setDraft((d) => ({ ...d, rules }))}
          />
          <BarterCard barter={draft.barter} />
        </div>
      </div>
      <UnavailableDaysModal
        open={adding}
        onClose={() => setAdding(false)}
        existing={draft.unavailable}
        onAdd={(range) =>
          setDraft((d) => ({
            ...d,
            unavailable: [...d.unavailable, { ...range, id: `unavail-${crypto.randomUUID()}` }],
          }))
        }
      />
      <UnsavedChangesModal
        open={blocked}
        variant={toPricing ? 'pricing' : 'leave'}
        saving={saving}
        onStay={() => blocker.state === 'blocked' && blocker.reset()}
        onDiscard={() => {
          if (blocker.state !== 'blocked') return
          discard()
          blocker.proceed()
        }}
        onSave={() => {
          void saveDraft().then((ok) => {
            if (blocker.state !== 'blocked') return
            if (ok) blocker.proceed()
            else blocker.reset()
          })
        }}
      />
      {savedToast && (
        <Toast
          message="Availability saved · Your booked calls stay as they are"
          className="fixed bottom-8 left-1/2 z-40 -translate-x-1/2"
        />
      )}
      <FloatingBookingLink link={dashboard?.bookingLink ?? 'creator.link/aisha'} />
    </div>
  )
}
