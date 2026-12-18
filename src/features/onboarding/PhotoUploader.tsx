import { cn } from '../../components/ui/cn'
import { Icon } from '../../components/ui/Icon'
import { profileCopy } from './copy'

interface PhotoUploaderProps {
  photo: string | null
  /** Red ring (invalid file, 1:1680). */
  invalid: boolean
  /** Smaller avatar shown behind the crop dialog (1:2506). */
  compact: boolean
  onPick: () => void
}

/** Avatar upload (1:1583): 90px grey disc with a user icon and a 22px "+" badge; with a photo, 84.71px + "Replace Photo". */
export function PhotoUploader({ photo, invalid, compact, onPick }: PhotoUploaderProps) {
  if (photo) {
    return (
      <div className="mt-[24.4px] flex flex-col items-start gap-[11.02px] self-center">
        <button
          type="button"
          onClick={onPick}
          aria-label={profileCopy.replacePhoto}
          className="size-[84.71px] cursor-pointer rounded-full bg-cover bg-center"
          style={{ backgroundImage: `url(${photo})` }}
        />
        <button
          type="button"
          onClick={onPick}
          className="cursor-pointer text-[13px] leading-4 font-medium text-text-secondary underline"
        >
          {profileCopy.replacePhoto}
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={profileCopy.addPhoto}
      className={cn(
        'relative mt-[24.4px] cursor-pointer self-center rounded-full',
        compact ? 'size-[66px] pr-0.5 pb-0.5' : 'size-[90px]',
      )}
    >
      <span
        className={cn(
          'flex size-full items-center justify-center rounded-full bg-avatar-placeholder text-avatar-icon',
          invalid && 'border-2 border-alert',
          compact && 'size-16',
        )}
      >
        <Icon name="user" size={compact ? 26.67 : 37.51} />
      </span>
      <span
        aria-hidden
        className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-text-primary font-inter text-[14px] leading-[17px] font-bold text-white"
      >
        +
      </span>
    </button>
  )
}
