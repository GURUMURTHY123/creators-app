import { AccentButton, FrameIcon, P, T } from './primitives'

export function SiteHeader() {
  return (
    <>
      <P x={48} y={184} w={791} h={39.55} className="bg-surface-raised" />
      <P x={48} y={223} w={791} h={1.1} className="bg-border-default" />
      <T x={70} y={196.8} h={12} size={8.78889} weight={600}>
        Home
      </T>
      <P x={70} y={210.37} w={24.72} h={1.1} className="bg-text-primary" />
      <T x={112.3} y={196.8} h={12} size={8.78889} weight={600} className="text-text-secondary">
        Exclusive
      </T>
      <T x={705} y={201.2} h={12} size={8.78889} weight={600}>
        Log In
      </T>
      <AccentButton x={743.4} y={192.79} w={45.4} h={27.18}>
        Join
      </AccentButton>
      <P x={797.3} y={193.89} w={19.78} h={19.78} className="rounded-full bg-action-secondary" />
      <FrameIcon name="paper-plane-tilt" x={803} y={200.21} size={7.7} />
    </>
  )
}
