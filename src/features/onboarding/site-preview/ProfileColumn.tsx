import { checkerImg, avatarImg, heroImg } from './assets'
import { AccentButton, FrameIcon, P, T } from './primitives'
import { HIGHLIGHTS } from './data'
import { Icon } from '../../../components/ui/Icon'

export function ProfileColumn() {
  return (
    <>
      {/* Column 1: profile */}
      <P
        x={91.9}
        y={251.02}
        w={211}
        h={341.66}
        className="overflow-hidden rounded-t-[13.18px] rounded-b-[8.79px] bg-surface-chip"
      >
        <div
          className="absolute top-0 left-0 h-[219.72px] w-[210.93px] overflow-hidden rounded-[13.18px]"
          style={{
            backgroundImage: `url(${heroImg})`,
            backgroundSize: 'auto 100%',
            backgroundPosition: '-68.8px 0',
          }}
        >
          <div
            className="absolute top-[112.6px] right-0 left-0 h-[190px]"
            style={{
              background: 'linear-gradient(to bottom, transparent, var(--color-hero-shade))',
            }}
          />
        </div>
      </P>
      <P
        x={168.6}
        y={442.45}
        w={57.68}
        h={57.68}
        className="rounded-full bg-cover"
        style={{
          backgroundImage: `url(${avatarImg}), url(${checkerImg})`,
          backgroundSize: '100% auto, 100% 100%',
          backgroundPosition: '0 -7.22px, 0 0',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 rounded-full border-[1.65px] border-(--site-accent)" />
      </P>
      <T x={158.4} y={504.54} h={16} size={12.0847} weight={600}>
        Maya Chen
      </T>
      <FrameIcon name="seal-check" x={226.3} y={507.58} size={7.69} />
      <P
        x={105.9}
        y={528.21}
        className="text-[7.69028px] leading-[10px] whitespace-pre text-text-secondary"
      >
        {`Yoga teacher & wellness coach · slow living\nadvocate. Sharing what’s helping me build a life that\nfeels good, one mindful step at a time `}
      </P>
      <T x={248.9} y={549.21} h={9} size={7.14097} weight={600} className="text-(--site-accent)">
        see more
      </T>
      <AccentButton x={104} y={566.32} w={90.7} h={27.18}>
        Send Enquiry
      </AccentButton>
      <P
        x={200.4}
        y={567}
        w={90.09}
        h={25.82}
        className="rounded-[6.32px] border-[0.55px] border-border-default bg-surface-raised"
      />
      <T x={222.7} y={573.49} h={12} size={8.78889} weight={600}>
        Connect
      </T>
      <P x={262.8} y={578.54} className="flex text-icon-primary">
        <Icon name="caret-down" size={6} />
      </P>

      {/* Highlights */}
      <P
        x={91.9}
        y={606.42}
        w={210.93}
        h={79.32}
        className="overflow-hidden rounded-[8.79px] bg-surface-chip"
      />
      <T x={98.5} y={613.02} h={13} size={9.8875} weight={600}>
        Highlights
      </T>
      <P x={91.9} y={606.42} w={210.93} h={79.32} className="overflow-hidden rounded-[8.79px]">
        {HIGHLIGHTS.map(([label, x]) => (
          <div
            key={label}
            className="absolute flex w-[32.96px] flex-col items-center"
            style={{ left: x - 91.9, top: 635.9 - 606.42 }}
          >
            <div
              className="size-[32.96px] rounded-[6.59px]"
              style={{ backgroundImage: `url(${checkerImg})`, backgroundSize: '100% 100%' }}
            />
            <span className="mt-[2.74px] text-[5.49305px] leading-2 font-medium whitespace-nowrap text-text-secondary">
              {label}
            </span>
          </div>
        ))}
      </P>
    </>
  )
}
