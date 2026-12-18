import { Icon } from '../../../components/ui/Icon'
import { useCopy } from '../useCopy'

/** "Your booking link" card (3:4641): copyable link plus a preview link. */
export function BookingLinkCard({ link }: { link: string }) {
  const url = `https://${link}`
  const { copied, copy } = useCopy(url)
  return (
    <section className="h-[209px] rounded-[14px] border border-border-default px-[19.4px] pt-[19.5px]">
      <h2 className="text-[14px] leading-[18px] font-semibold text-neutral-900">
        Your booking link
      </h2>
      <p className="mt-[12.8px] w-[296px] text-[12px] leading-[16.7px] text-text-secondary">
        One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same
        hours and tell us who they are when booking.
      </p>
      <div className="mt-[12.2px] ml-[0.1px] flex h-[47px] w-[298px] items-center rounded-[10px] bg-surface-sunken pr-[6.5px] pl-[13.3px]">
        <Icon name="link-simple" className="text-neutral-900" />
        <span className="ml-[9.9px] text-[13px] leading-[17px] font-medium text-neutral-900">
          {link}
        </span>
        <button
          type="button"
          onClick={() => void copy()}
          className="ml-auto h-[34px] w-[62px] cursor-pointer rounded-[9.5px] border border-border-default bg-surface-raised text-[13px] leading-[17px] font-semibold text-neutral-900"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="mt-3 ml-[2.7px] inline-flex items-center gap-[7px] text-[12px] leading-4 font-medium text-text-primary"
      >
        <Icon name="arrow-up-right" size={6.8} />
        Preview booking page
      </a>
    </section>
  )
}
