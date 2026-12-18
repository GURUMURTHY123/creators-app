import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { SiteColor, SiteFont } from '../../api/profile'
import { FeedColumn } from './site-preview/FeedColumn'
import { ProfileColumn } from './site-preview/ProfileColumn'
import { SidebarColumn } from './site-preview/SidebarColumn'
import { SiteHeader } from './site-preview/SiteHeader'
import { FONT_OPTIONS } from './siteTheme'

/** Static demo of the creator's public site inside a browser window (frame 1:1909). */
const SCROLL_TRACK = 719
const THUMB = 51
const THUMB_INSET = 5
const SITE_WIDTH = 791
const SITE_HEIGHT = 700

export function SitePreview({
  color,
  font,
  handle,
}: {
  color: SiteColor
  font: SiteFont
  handle: string
}) {
  const family = FONT_OPTIONS.find((f) => f.id === font)?.family ?? 'var(--font-sans)'
  const scroller = useRef<HTMLDivElement>(null)
  const [thumbTop, setThumbTop] = useState(THUMB_INSET)
  // The mock site is drawn at 791px; on narrower screens it is scaled down to fit, not cropped.
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const fit = () => setScale(Math.min(1, el.clientWidth / SITE_WIDTH))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const update = () => {
      const range = el.scrollHeight - el.clientHeight
      const free = SCROLL_TRACK - THUMB - THUMB_INSET * 2
      setThumbTop(THUMB_INSET + (range > 0 ? (el.scrollTop / range) * free : 0))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    return () => el.removeEventListener('scroll', update)
  }, [])

  const vars = {
    '--site-accent': `var(--color-site-${color})`,
    '--site-accent-deep': `var(--color-site-${color}-deep)`,
  } as CSSProperties

  return (
    <div className="relative h-[763px] w-[800px] max-w-full overflow-hidden rounded-[16px] bg-surface-raised shadow-browser">
      {/* Chrome bar */}
      <div className="flex h-11 items-center bg-surface-chip pl-4">
        <div className="flex gap-2">
          <span className="size-2 rounded-full bg-site-dot" />
          <span className="size-2 rounded-full bg-site-dot" />
          <span className="size-2 rounded-full bg-site-dot" />
        </div>
        <div className="ml-2 flex h-[25px] items-center rounded-full bg-surface-raised px-3 font-inter text-[12px] leading-[15px] text-text-tertiary">
          {handle}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 rounded-[16px] border border-border-default" />
      <div className="absolute top-11 right-0 bottom-0 left-0">
        <div
          ref={scroller}
          role="region"
          aria-label="Website preview"
          tabIndex={0}
          className="no-scrollbar h-full w-full overflow-x-hidden overflow-y-auto"
          style={{ ...vars, fontFamily: family }}
        >
          <div
            style={scale < 1 ? { width: SITE_WIDTH * scale, height: SITE_HEIGHT * scale } : undefined}
          >
            <div
              aria-hidden="true"
              className="relative h-[700px] w-[791px] origin-top-left overflow-hidden bg-surface-raised text-text-primary"
              style={scale < 1 ? { transform: `scale(${scale})` } : undefined}
            >
              <SiteHeader />
              <ProfileColumn />
              <FeedColumn />
              <SidebarColumn />
            </div>
          </div>
        </div>
        {/* Scrollbar drawn in the frame: 9px track, 7x51 thumb */}
        <div className="pointer-events-none absolute top-0 right-0 bottom-0 w-[9px] rounded-[4.5px] bg-scrollbar-track">
          <div
            className="absolute right-px h-[51px] w-[7px] rounded-[3.5px] bg-scrollbar-thumb"
            style={{ top: thumbTop }}
          />
        </div>
      </div>
    </div>
  )
}
