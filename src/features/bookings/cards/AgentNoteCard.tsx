import type { AgentNote } from '../../../api/types'
import { Icon } from '../../../components/ui/Icon'

export interface AgentNoteCardProps {
  note: AgentNote
  onViewAll?: () => void
}

function joinNames(names: string[]): string {
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

export function AgentNoteCard({ note, onViewAll }: AgentNoteCardProps) {
  return (
    <div className="flex h-[60px] items-center rounded-[12px] border border-border-default pr-[19px] pl-[17px]">
      <Icon name="sparkle" className="text-neutral-900" />
      <p className="ml-[12.4px] w-[188px] text-[13px] leading-[17px] font-medium text-neutral-900">
        Your AI agent spoke with {note.count} brands — {joinNames(note.brands)}
      </p>
      <button
        type="button"
        onClick={onViewAll}
        className="ml-auto inline-flex max-md:min-h-11 cursor-pointer items-center gap-[8.5px] text-[13px] leading-[17px] font-semibold text-neutral-900"
      >
        View all
        <Icon name="caret-right" size={8.25} />
      </button>
    </div>
  )
}
