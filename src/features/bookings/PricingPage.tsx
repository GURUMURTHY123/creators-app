import { Link } from 'react-router'
import { Icon } from '../../components/ui/Icon'
import { AvailabilityTabs } from './availability/AvailabilityTabs'
import { PageHeader } from './PageHeader'

/** Placeholder for the Pricing tab (not designed; header and tabs follow 3:7660). */
export default function PricingPage() {
  return (
    <div className="px-4 pt-6 pb-28 md:px-[34px] md:pt-7 xl:pr-10">
      <Link
        to="/bookings"
        className="flex w-fit items-center gap-2 max-md:min-h-11 text-[13px] leading-[17px] font-medium text-text-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        <Icon name="arrow-left" />
        Bookings
      </Link>
      <div className="mt-6">
        <PageHeader
          title="Availability & pricing"
          subtitle="Set when people can book you, and what your calls cost."
        />
      </div>
      <div className="mt-6">
        <AvailabilityTabs active="pricing" />
      </div>
      <p className="mt-6 text-[14px] leading-[18px] text-text-secondary">
        Pricing settings are coming soon.
      </p>
    </div>
  )
}
