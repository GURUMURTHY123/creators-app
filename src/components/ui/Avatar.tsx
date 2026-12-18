import { cn } from './cn'

export type AvatarTone = 'dark' | 'raised' | 'subtle'

export interface AvatarProps {
  /** Initials or a single letter. */
  initials?: string
  src?: string
  alt?: string
  /** Diameter in px (frames use 24, 32, 40, 52). */
  size?: number
  /**
   * dark = sidebar account (#2B2B2B, Manrope 12/600, 3:3860); raised = next-call card
   * (#2E2D34, white); subtle = request / panel (#F5F6F9, #353241). For photos, the tone colour
   * shows behind the image (e.g. #FFE8CC under Priya, 3:3860) via `backgroundClassName`.
   */
  tone?: AvatarTone
  backgroundClassName?: string
  className?: string
}

const TONE: Record<AvatarTone, string> = {
  dark: 'bg-avatar-dark text-text-inverse font-manrope tracking-[0.01em]',
  raised: 'bg-neutral-800 text-text-inverse',
  subtle: 'bg-surface-sunken text-text-primary',
}

// Initials font size per diameter, from the frames: 24→13, 32→12 (Manrope), 40→15, 52→20.
function fontSize(size: number): number {
  if (size <= 24) return 13
  if (size <= 32) return 12
  if (size <= 40) return 15
  return 20
}

export function Avatar({
  initials,
  src,
  alt = '',
  size = 32,
  tone = 'subtle',
  backgroundClassName,
  className,
}: AvatarProps) {
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold',
        TONE[tone],
        backgroundClassName,
        className,
      )}
      style={{ width: size, height: size, fontSize: fontSize(size) }}
      role={src ? undefined : 'img'}
      aria-label={src ? undefined : alt || initials}
    >
      {src ? <img src={src} alt={alt} className="size-full object-cover" /> : initials}
    </span>
  )
}
