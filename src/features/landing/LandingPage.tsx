import { Link } from 'react-router'

/** Lo-fi dummy landing page (1:1604, 1440×1396). Placeholder copy is part of the design. */
export default function LandingPage() {
  return (
    <div className="min-h-[1396px] bg-white font-inter text-[14px]">
      <nav className="relative flex h-[65px] items-start justify-between bg-lofi-nav px-6">
        <div className="mt-[20.5px] h-6 w-[110px] bg-lofi-logo" aria-label="Logo placeholder" />
        <ul className="absolute top-6 left-[416.67px] hidden h-[17px] w-[250px] bg-white leading-[17px] whitespace-nowrap text-lofi-text lg:block">
          <li className="absolute left-0">Nav 1</li>
          <li className="absolute left-[69px]">Nav 2</li>
          <li className="absolute left-[140px]">Nav 3</li>
          <li className="absolute left-[211px]">Nav 4</li>
        </ul>
        <div className="mt-4 flex items-center gap-[23.5px]">
          <Link to="/auth" className="leading-[17px] text-lofi-ink">
            Sign In
          </Link>
          <Link
            to="/auth"
            className="flex h-[33px] w-[145px] items-center justify-center rounded bg-lofi-button leading-[17px] text-white"
          >
            Join as a Creator
          </Link>
        </div>
      </nav>
      <section className="flex min-h-[1331px] flex-col items-center bg-lofi-hero px-4 pt-[95.9px]">
        <p className="text-[12px] leading-[15px] tracking-[0.1em] text-lofi-faint">
          PLACEHOLDER EYEBROW TEXT
        </p>
        <h1 className="mt-[19.6px] max-w-[675px] text-center text-[48px] leading-[58.5px] font-bold text-lofi-heading">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="mt-[20.1px] max-w-[541px] text-center text-[18px] leading-[21.5px] text-lofi-text">
          Placeholder supporting copy for the dummy landing page. This text stands in for real
          messaging until content is finalized.
        </p>
        <div className="mt-[20.45px] flex h-[43px] w-[264px] items-start gap-[12.5px] bg-white">
          <Link
            to="/auth"
            className="flex h-[41px] w-[126px] items-center justify-center rounded bg-lofi-button-muted leading-[17px] text-white"
          >
            Get Started
          </Link>
          <button
            type="button"
            className="flex h-[42px] w-[125px] cursor-pointer items-center justify-center rounded-[3.5px] border border-lofi-outline leading-[17px] text-lofi-button-muted"
          >
            Learn More
          </button>
        </div>
        <div className="mt-5 flex h-[460px] w-full max-w-[1000px] items-center justify-center bg-lofi-image leading-[17px] text-lofi-faint">
          IMAGE PLACEHOLDER
        </div>
      </section>
    </div>
  )
}
