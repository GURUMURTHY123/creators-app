import { useNavigate } from 'react-router'
import { Tabs } from '../../../components/ui/Tabs'

export type AvailabilityTab = 'availability' | 'pricing'

const ITEMS = [
  { value: 'availability' as const, label: 'Availability', icon: 'calendar' as const },
  { value: 'pricing' as const, label: 'Pricing', icon: 'currency-circle-dollar' as const },
]

/** Availability / Pricing switch (3:7970); picking the other tab navigates to its route. */
export function AvailabilityTabs({ active }: { active: AvailabilityTab }) {
  const navigate = useNavigate()
  return (
    <Tabs
      size="lg"
      aria-label="Availability and pricing"
      items={ITEMS}
      value={active}
      onChange={(tab) => {
        if (tab !== active) navigate(`/bookings/${tab}`)
      }}
    />
  )
}
