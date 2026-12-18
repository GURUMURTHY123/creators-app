import { Icon } from '../../components/ui/Icon'
import { useCopy } from './useCopy'

/** "Your booking page" pill pinned to the bottom-right (3:6514). */
export function FloatingBookingLink({ link }: { link: string }) {
  const { copied, copy } = useCopy(`https://${link}`)
  return (
    <div className="fixed right-[max(32px,calc((100vw-1440px)/2+32px))] bottom-6 z-20 flex h-[53px] items-center gap-[11px] rounded-full border border-border-muted bg-surface-raised pr-[8px] pl-[18px] shadow-floating max-md:hidden">
      <Icon name="globe" size={13} className="text-icon-primary" />
      <div className="mr-[9px]">
        <div className="text-[11px] leading-[14px] font-medium text-text-secondary">
          Your booking page
        </div>
        <div className="text-[13px] leading-[17px] font-semibold text-neutral-900">{link}</div>
      </div>
      <button
        type="button"
        onClick={() => void copy()}
        className="h-[34px] cursor-pointer rounded-full border border-border-muted bg-surface-raised px-[14px] text-[13px] leading-[17px] font-semibold text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <a
        href={`https://${link}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-[33px] items-center gap-2 rounded-full bg-neutral-900 px-[17px] text-[13px] leading-[17px] font-semibold text-text-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
      >
        <Icon name="arrow-up-right" size={7.9} />
        Open
      </a>
    </div>
  )
}
