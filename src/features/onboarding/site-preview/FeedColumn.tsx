import { FrameIcon, ImageBlock, P, T } from './primitives'
import { FEED_TABS } from './data'

export function FeedColumn() {
  return (
    <>
      {/* Column 2: feed */}
      <P
        x={315.5}
        y={251.02}
        w={27.46}
        h={20.87}
        className="flex items-center justify-center rounded-[9.89px] bg-text-primary text-[7.69028px] leading-[10px] font-semibold text-text-inverse"
      >
        All
      </P>
      {FEED_TABS.map(([label, x, w]) => (
        <P
          key={label}
          x={x}
          y={251.29}
          w={w}
          h={20.32}
          className="flex items-center justify-center rounded-[9.61px] border-[0.55px] border-border-default bg-surface-raised text-[7.69028px] leading-[10px] font-semibold whitespace-nowrap text-text-secondary"
        >
          {label}
        </P>
      ))}
      <T x={315.5} y={280} h={10} size={8.23958} weight={600}>
        Recent
      </T>

      <FrameIcon name="push-pin" x={316.6} y={302.48} size={7.2} />
      <T x={325.4} y={301.04} h={9} size={7.14097} weight={600} className="text-text-tertiary">
        Pinned
      </T>
      <T x={353.4} y={301.59} h={9} size={7.14097} className="text-text-tertiary">
        1h ago
      </T>
      <P x={315.5} y={318.03} w={302.12} h={186.76} className="overflow-hidden rounded-[8.79px]">
        {/* children are relative to this box */}
        <ImageBlock
          from={[315.5, 318.03]}
          x={315.5}
          y={318.03}
          w={175.23}
          h={186.76}
          iconX={397.8}
          iconY={406.88}
          iconSize={10.7}
        />
        <ImageBlock
          from={[315.5, 318.03]}
          x={492.4}
          y={318.03}
          w={62.07}
          h={92.83}
          iconX={518.9}
          iconY={360.61}
          iconSize={9.1}
        />
        <ImageBlock
          from={[315.5, 318.03]}
          x={556.1}
          y={318.03}
          w={62.07}
          h={92.83}
          iconX={582.6}
          iconY={360.61}
          iconSize={9.1}
        />
        <ImageBlock
          from={[315.5, 318.03]}
          x={492.4}
          y={412.51}
          w={62.07}
          h={92.83}
          iconX={518.9}
          iconY={455.09}
          iconSize={9.1}
        />
        <ImageBlock
          from={[315.5, 318.03]}
          x={556.1}
          y={412.51}
          w={62.07}
          h={92.83}
          iconX={582.6}
          iconY={455.09}
          iconSize={9.1}
        />
        <P
          from={[315.5, 318.03]}
          x={556.1}
          y={412.51}
          w={62.07}
          h={92.83}
          className="bg-black/60"
        />
      </P>
      <T
        x={556.1}
        y={450.59}
        w={62.07}
        h={17}
        size={13.1833}
        weight={600}
        className="text-center text-text-inverse"
      >
        +3
      </T>
      <T x={315.5} y={511.01} h={12} size={8.78889} weight={500}>
        Sunday market haul + what’s in my studio bag this week
      </T>
      <P x={315.5} y={535.01} w={302.12} h={0.55} className="bg-border-subtle" />

      <T x={315.5} y={544.38} h={9} size={7.14097} className="text-text-tertiary">
        2h ago
      </T>
      <P
        x={315.5}
        y={558.25}
        className="text-[8.78889px] leading-[11.33px] font-medium whitespace-pre"
      >
        {`Three things I wish someone told me before my first year of teaching\nyoga: your body will not look like your students’ bodies, rest is a practice\nnot a reward, and the...`}
      </P>
      <T x={315.5} y={596.56} h={9} size={7.14097} weight={600} className="text-neutral-900">
        see more
      </T>
      <P x={315.5} y={617.95} w={302.12} h={0.55} className="bg-border-subtle" />

      <T x={315.5} y={627.32} h={9} size={7.14097} className="text-text-tertiary">
        5h ago
      </T>
      <P x={315.5} y={641.57} w={302.12} h={186.76} className="overflow-hidden rounded-[8.79px]">
        <ImageBlock
          from={[315.5, 641.57]}
          x={315.5}
          y={641.57}
          w={175.23}
          h={186.76}
          iconX={397.8}
          iconY={730.42}
          iconSize={10.7}
        />
        <ImageBlock
          from={[315.5, 641.57]}
          x={492.4}
          y={641.57}
          w={125.24}
          h={92.83}
          iconX={549.7}
          iconY={683.46}
          iconSize={10.7}
        />
        <ImageBlock
          from={[315.5, 641.57]}
          x={492.4}
          y={736.05}
          w={125.24}
          h={92.28}
          iconX={549.7}
          iconY={777.66}
          iconSize={10.7}
        />
      </P>
      <T x={315.5} y={836.74} h={12} size={8.78889} weight={500}>
        Studio shoot
      </T>
      <P x={315.5} y={860.74} w={302.12} h={0.55} className="bg-border-subtle" />
      <T x={315.5} y={870.12} h={9} size={7.14097} className="text-text-tertiary">
        18h ago
      </T>
    </>
  )
}
