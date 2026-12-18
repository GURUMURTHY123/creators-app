import type { CSSProperties, ReactNode } from 'react'
import checker from '../../assets/images/checker.png'
import { cn } from '../../components/ui/cn'
import { copy } from './copy'

interface AuthCardProps {
  children: ReactNode
  /**
   * Keeps the card's top edge where it sits when the card is `anchorHeight` tall instead of
   * re-centring as it grows (the invalid-email frame 1:2686 grows downwards from 1:1527).
   */
  anchorHeight?: number
  className?: string
}

/** White 560px card (1:1527): 1px #E2E0E6 border, radius 24, 48px padding, shadow 0 4 12 8%. */
export function AuthCard({ children, anchorHeight, className }: AuthCardProps) {
  const style: CSSProperties | undefined = anchorHeight
    ? { paddingTop: `max(24px, calc((100vh - ${anchorHeight}px) / 2))` }
    : undefined
  return (
    <main
      className={cn(
        'relative flex min-h-screen justify-center px-4 py-6',
        anchorHeight ? 'items-start' : 'items-center',
      )}
      style={style}
    >
      <div
        className={cn(
          'w-full max-w-[560px] rounded-auth-card border border-border-default bg-surface-raised p-12 shadow-elevation-md max-sm:p-6',
          className,
        )}
      >
        {children}
      </div>
    </main>
  )
}

/** 72px checker circle + "Welcome to Creators.app" heading group (1:1527). */
export function BrandHeader() {
  return (
    <header className="flex flex-col items-center">
      <div
        aria-hidden
        className="size-[72px] rounded-full bg-cover"
        style={{ backgroundImage: `url(${checker})`, backgroundSize: '100% 100%' }}
      />
      <h1 className="mt-6 text-[20px] leading-[26px] font-semibold text-text-primary">
        {copy.brand.heading}
      </h1>
      <p className="mt-[6.6px] text-body leading-[21px] text-text-secondary">
        {copy.brand.subheading}
      </p>
    </header>
  )
}

/** Step heading used under the email chip (1:1550): 18/500 title + 16 secondary text. */
export function StepHeading({
  title,
  children,
  className = 'mt-[26.4px]',
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <h1 className="text-[18px] leading-[23px] font-medium text-text-primary">{title}</h1>
      <p className="mt-[8.3px] text-body leading-[21px] text-text-secondary">{children}</p>
    </div>
  )
}
