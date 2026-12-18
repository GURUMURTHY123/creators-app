import type { CSSProperties } from 'react'
import { ICONS, MULTICOLOR_ICONS, type IconName } from './icons'
import { cn } from './cn'

export type { IconName }

const urls = import.meta.glob<string>('../../assets/icons/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const URL_BY_NAME: Record<string, string> = Object.fromEntries(
  Object.entries(urls).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, -4), url]),
)

export interface IconProps {
  name: IconName
  /** Size of the longer side in px. Defaults to the SVG's own width/height. */
  size?: number
  className?: string
  /** Accessible label; icons are decorative (aria-hidden) when omitted. */
  label?: string
}

export function Icon({ name, size, className, label }: IconProps) {
  const natural = ICONS[name]
  const scale = size ? size / Math.max(natural.width, natural.height) : 1
  const width = natural.width * scale
  const height = natural.height * scale
  const url = URL_BY_NAME[name] ?? ''
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }

  if (MULTICOLOR_ICONS.has(name)) {
    return (
      <img
        src={url}
        width={width}
        height={height}
        alt={label ?? ''}
        aria-hidden={label ? undefined : true}
        className={cn('inline-block shrink-0', className)}
      />
    )
  }

  const style: CSSProperties = {
    width,
    height,
    backgroundColor: 'currentColor',
    maskImage: `url("${url}")`,
    maskSize: '100% 100%',
    maskRepeat: 'no-repeat',
    WebkitMaskImage: `url("${url}")`,
    WebkitMaskSize: '100% 100%',
    WebkitMaskRepeat: 'no-repeat',
  }
  return <span {...a11y} className={cn('inline-block shrink-0', className)} style={style} />
}
