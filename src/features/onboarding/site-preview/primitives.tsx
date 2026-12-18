import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../../components/ui/cn'
import { Icon, type IconName } from '../../../components/ui/Icon'

/**
 * Coordinates in the preview are the frame's (1:1909), relative to the site origin (48,184),
 * so they can be audited against figma-export/specs/1-1909.txt.
 */
const OX = 48
const OY = 184

export type Origin = readonly [number, number]
const SITE: Origin = [OX, OY]

interface PProps {
  /** Frame coordinates of the containing box; defaults to the site origin. */
  from?: Origin
  x: number
  y: number
  w?: number
  h?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/** Absolutely positioned box at frame coordinates. */
export function P({ from = SITE, x, y, w, h, className, style, children }: PProps) {
  return (
    <div
      className={cn('absolute', className)}
      style={{ left: x - from[0], top: y - from[1], width: w, height: h, ...style }}
    >
      {children}
    </div>
  )
}

interface TProps extends Omit<PProps, 'children'> {
  size: number
  weight?: number
  children: ReactNode
}

/** Single-line text; the box height is the line height. */
export function T({ size, weight, h, className, style, children, ...box }: TProps) {
  return (
    <P
      {...box}
      h={h}
      className={cn('whitespace-nowrap', className)}
      style={{ fontSize: size, fontWeight: weight, lineHeight: `${h}px`, ...style }}
    >
      {children}
    </P>
  )
}

export function FrameIcon({
  name,
  x,
  y,
  size,
}: {
  name: IconName
  x: number
  y: number
  size: number
}) {
  return (
    <P x={x} y={y} className="flex text-icon-primary">
      <Icon name={name} size={size} />
    </P>
  )
}

export function ImageBlock({
  from,
  x,
  y,
  w,
  h,
  iconX,
  iconY,
  iconSize,
}: {
  from: Origin
  x: number
  y: number
  w: number
  h: number
  iconX: number
  iconY: number
  iconSize: number
}) {
  return (
    <>
      <P from={from} x={x} y={y} w={w} h={h} className="bg-site-placeholder" />
      <P from={from} x={iconX} y={iconY} className="flex text-icon-primary">
        <Icon name="image" size={iconSize} />
      </P>
    </>
  )
}

export function AccentButton({
  x,
  y,
  w,
  h,
  children,
}: {
  x: number
  y: number
  w: number
  h: number
  children: ReactNode
}) {
  return (
    <P
      x={x}
      y={y}
      w={w}
      h={h}
      className="flex items-center justify-center rounded-[4.39px] bg-(--site-accent) text-[8.78889px] leading-3 font-semibold whitespace-nowrap text-text-inverse"
    >
      {children}
    </P>
  )
}
