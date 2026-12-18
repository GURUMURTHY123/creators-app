import type { Stat } from '../../../api/types'
import { Icon } from '../../../components/ui/Icon'

export function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="h-[133px] max-md:h-auto rounded-[7px] border border-neutral-100 bg-surface-raised p-[9.5px]">
      <div className="flex h-16 max-md:h-auto max-md:min-h-16 gap-[10px] rounded-[4px] bg-[#f5f5f5] p-[6px] pt-[7px]">
        <span className="flex size-[19px] shrink-0 items-center justify-center rounded-[4px] bg-violet-100 text-violet-500">
          <Icon name="broadcast" />
        </span>
        <div className="flex flex-col">
          <span className="text-[15px] leading-[19px] text-neutral-700">{stat.label}</span>
          <span className="mt-[2.6px] text-[18px] leading-[23px] font-semibold text-black">
            {stat.value.toLocaleString('en-US')}
          </span>
        </div>
      </div>
      <div className="mt-[20.7px] max-md:mt-3 flex items-center gap-[7.6px] pl-[3.6px] text-[16px] leading-[21px]">
        <Icon name="trend-up" className="text-green-500" />
        <span>
          <span className="font-medium text-green-500">
            {stat.delta >= 0 ? '+' : ''}
            {stat.delta}
          </span>{' '}
          <span className="text-neutral-600">from last week</span>
        </span>
      </div>
    </div>
  )
}
