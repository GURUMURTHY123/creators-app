import { useNavigate } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/ui/Icon'
import { PageHeader } from './PageHeader'
import { useCompleteSetup } from './queries'

function Visual() {
  const ring = (inset: number, opacity: number) => (
    <span
      aria-hidden
      className="absolute rounded-full border-[1.5px] border-white"
      style={{ inset: inset - 0.75, opacity }}
    />
  )
  return (
    <div
      aria-hidden
      className="absolute top-[-7.25px] right-[-23.25px] hidden size-[418.5px] lg:block"
    >
      {ring(0, 0.07)}
      {ring(60, 0.09)}
      {ring(120, 0.12)}
      <div
        className="absolute top-[130px] left-[19.55px] h-[109px] w-[260px] origin-top-left rotate-3 rounded-[14px] bg-surface-raised"
        style={{ boxShadow: '0 8px 24px #00000040' }}
      >
        <span className="absolute top-5 left-[17px] flex size-6 items-center justify-center rounded-full bg-surface-sunken text-[9px] font-semibold text-text-primary">
          P
        </span>
        <span className="absolute top-4 left-12 text-[13px] leading-[21px] font-semibold text-neutral-900">
          Priya Sharma
        </span>
        <span className="absolute top-[34px] left-12 text-[11px] leading-[21px] whitespace-nowrap text-text-secondary">
          Video · 30 min · Thu 4:00 PM
        </span>
        <span className="absolute top-[23.5px] right-4 text-[13px] leading-[19px] font-semibold text-neutral-900">
          ₹1,500
        </span>
        <span className="absolute top-[58.5px] left-[16.5px] flex h-[35px] w-[112px] items-center justify-center rounded-[10px] border border-border-default text-[13px] font-semibold text-neutral-900">
          Decline
        </span>
        <span className="absolute top-[58px] left-[134px] flex h-[33px] w-[110px] items-center justify-center rounded-[10px] bg-neutral-900 text-[13px] font-semibold text-text-inverse">
          Accept
        </span>
      </div>
      <div
        className="absolute top-[269.25px] left-[129.25px] flex h-[26px] w-[162px] items-center gap-2 rounded-full bg-surface-raised pl-2.5 text-[11px] font-semibold text-neutral-900"
        style={{ boxShadow: '0 8px 24px #00000033' }}
      >
        <Icon name="handshake" size={12} />
        Nike wants a collab call
      </div>
    </div>
  )
}

function Step({
  n,
  title,
  body,
  optional,
  children,
  className,
}: {
  n: number
  title: string
  body: string
  optional?: boolean
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <span className="flex size-[30px] items-center justify-center rounded-[8px] bg-surface-sunken text-[13px] font-semibold text-text-primary">
        {n}
      </span>
      <div className="mt-[10px] flex items-center gap-2">
        <h3 className="text-[17px] leading-[22px] font-semibold text-neutral-900">{title}</h3>
        {optional && (
          <span className="inline-flex h-[22px] items-center rounded-full bg-surface-sunken px-2.5 text-[11px] leading-[14px] font-medium text-text-primary">
            Optional
          </span>
        )}
      </div>
      <p className="mt-[11px] text-[14px] leading-[21px] text-text-secondary">{body}</p>
      {children}
    </div>
  )
}

export default function BookingsIntro() {
  const navigate = useNavigate()
  const setup = useCompleteSetup()
  const start = () => setup.mutate(undefined, { onSuccess: () => navigate('/bookings/availability') })

  return (
    <div className="px-4 pt-6 pb-10 md:px-10 md:pt-[40px] xl:pl-[40px]">
      <PageHeader size="lg" title="Bookings" subtitle="Get booked for 1:1 calls by fans and brands." />

      <section className="relative mt-[20px] flex min-h-[404px] items-center overflow-hidden rounded-[24px] bg-neutral-900 px-6 py-10 md:pl-14">
        <div className="max-w-[514px]">
          <p className="text-[12px] leading-4 font-semibold tracking-[2px] text-[#aaa8b4]">
            BOOKINGS · 1:1 CALLS
          </p>
          <h2 className="mt-4 text-[38px] leading-[47.5px] font-semibold text-text-inverse">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="mt-[23.7px] text-[16px] leading-[23px] text-text-on-dark">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set
            the hours and prices — and approve every request.
          </p>
          <button
            type="button"
            onClick={start}
            disabled={setup.isPending}
            className="mt-[19.8px] inline-flex h-12 w-[185px] cursor-pointer items-center rounded-[12px] bg-surface-raised pl-[22px] text-[15px] leading-[19px] font-semibold text-neutral-900"
          >
            Set up bookings
            <Icon name="arrow-up-right" size={9} className="ml-3" />
          </button>
          <p className="mt-[18.1px] text-[13px] leading-[17px] text-[#9695a0]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
        <Visual />
      </section>

      <section className="mt-[20px] rounded-[20px] border border-border-default px-7 pt-[19px] pb-[28px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12px] leading-4 font-semibold tracking-[1.6px] text-text-secondary">
            GET STARTED · 2 STEPS + 2 s OPTIONAL
          </p>
          <div className="flex items-center gap-[10px] text-[12px] leading-4 font-medium text-text-secondary">
            <span className="flex gap-1">
              <span className="h-1 w-7 rounded-sm bg-border-default" />
              <span className="h-1 w-7 rounded-sm bg-border-default" />
            </span>
            0 of 2 done
          </div>
        </div>
        <div className="mt-[42.7px] grid grid-cols-1 gap-8 xl:grid-cols-[484.4px_1fr] xl:gap-x-[62px]">
          <Step
            n={1}
            title="Set your hours & prices"
            body="Pick when people can book you and what each call costs — all on one page."
          >
            <Button
              variant="primary"
              size="sm"
              icon="calendar"
              onClick={start}
              disabled={setup.isPending}
              className="mt-[25.5px] w-[164px] justify-start! gap-[9.75px]! pl-[15.75px]!"
            >
              Set hours &amp; prices
            </Button>
          </Step>
          <Step
            n={2}
            optional
            title="Let AI take brand calls"
            body="Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary."
            className="max-w-[473.66px]"
          />
        </div>
      </section>
    </div>
  )
}
