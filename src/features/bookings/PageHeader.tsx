import type { ReactNode } from 'react'
import { cn } from '../../components/ui/cn'

export interface PageHeaderProps {
  title: string
  subtitle: string
  /** lg = intro (28px title, 3:6382); md = calls landing (24px, 3:3860). */
  size?: 'lg' | 'md'
  action?: ReactNode
}

export function PageHeader({ title, subtitle, size = 'md', action }: PageHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 max-md:flex-col max-md:items-stretch">
      <div>
        <h1
          className={cn(
            'font-semibold text-neutral-900',
            size === 'lg' ? 'text-[28px] leading-9' : 'text-[24px] leading-[31px]',
          )}
        >
          {title}
        </h1>
        <p className={cn('text-[14px] leading-[18px] text-text-secondary', size === 'lg' ? 'mt-1' : 'mt-1.5')}>
          {subtitle}
        </p>
      </div>
      {action}
    </header>
  )
}
