import { AccentButton, P, T } from './primitives'
import { PLANS } from './data'

export function SidebarColumn() {
  return (
    <>
      <P
        x={630.3}
        y={251.02}
        w={164.79}
        h={153.81}
        className="overflow-hidden rounded-[13.18px]"
        style={{
          background:
            'linear-gradient(137deg, var(--site-accent) 0px, var(--site-accent-deep) 160.6px)',
        }}
      >
        <div
          className="absolute size-[120.85px] rounded-full bg-white/8"
          style={{ left: 87.88, top: -43.95 }}
        />
      </P>
      <P x={641.3} y={262} w={71.58} h={13.49} className="rounded-[4.39px] bg-white/16" />
      <P x={646.75} y={267.1} w={3.3} h={3.3} className="rounded-full bg-site-live" />
      <T x={653.3} y={264.89} h={8} size={6.04236} weight={600} className="text-text-inverse">
        UPCOMING EVENT
      </T>
      <P
        x={641.3}
        y={334.41}
        className="text-[10.9861px] leading-[14px] font-semibold whitespace-pre text-text-inverse"
      >
        {`Live Q&A: Building a\nSlow Morning Routine`}
      </P>
      <T x={641.3} y={370.8} h={9} size={7.14097} className="text-text-inverse/75">
        Sun, Aug 24 · 7:00 PM
      </T>
      <P
        x={641.3}
        y={374.61}
        w={64.58}
        h={18.89}
        className="flex items-center justify-center rounded-[5.49px] bg-surface-raised text-[7.14097px] leading-[9px] font-semibold text-text-primary"
      >
        Set Reminder
      </P>
      <P x={701.7} y={409.22} w={21.97} h={3.3} className="bg-surface-raised" />
      <P x={701.71} y={409.21} w={8.79} h={3.3} className="rounded-full bg-text-primary" />
      <P x={713.75} y={409.21} w={3.3} h={3.3} className="rounded-full bg-border-default" />
      <P x={720.35} y={409.21} w={3.3} h={3.3} className="rounded-full bg-border-default" />

      <T x={630.3} y={426.25} h={13} size={9.8875} weight={600}>
        Subscriptions
      </T>
      <T x={764.1} y={428.28} h={9} size={7.14097} weight={600} className="text-neutral-900">
        View all ›
      </T>
      {PLANS.map((c) => (
        <div key={c.name}>
          <P
            x={630.5}
            y={c.y}
            w={164.24}
            h={c.h}
            className="rounded-[8.51px] border-[0.55px] border-border-default bg-surface-chip"
          />
          <T x={641.8} y={c.nameY} h={12} size={8.78889} weight={600}>
            {c.name}
          </T>
          <T x={641.8} y={c.priceY} h={16} size={12.0847} weight={600}>
            {c.price}
          </T>
          <T x={c.moX} y={c.moY} h={9} size={7.14097} className="text-text-tertiary">
            /mo
          </T>
          <T x={641.8} y={c.descY} h={9} size={7.14097} className="text-text-secondary">
            {c.desc}
          </T>
          <AccentButton x={641.8} y={c.btnY} w={141.7} h={c.btnH}>
            Subscribe
          </AccentButton>
        </div>
      ))}
    </>
  )
}
