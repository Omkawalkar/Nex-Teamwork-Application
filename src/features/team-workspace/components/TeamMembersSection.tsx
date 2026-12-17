import { ChevronDown, Plus } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { toast } from 'sonner'

interface Props { onInvite: () => void; onAdd: () => void }

export function TeamMembersSection({ onInvite, onAdd }: Props) {
  return (
    <section className="team-members-section">
      <div><h2>Team Members</h2><p>Meet your team and collaborate together.</p></div>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild><button type="button" className="new-member-button"><Plus size={16} />New<ChevronDown size={14} /></button></DropdownMenu.Trigger>
        <DropdownMenu.Portal><DropdownMenu.Content className="dropdown-content" align="end" sideOffset={8}>
          <DropdownMenu.Item className="dropdown-item" onSelect={onInvite}>Invite Member</DropdownMenu.Item>
          <DropdownMenu.Item className="dropdown-item" onSelect={onAdd}>Add Team Member</DropdownMenu.Item>
          <DropdownMenu.Item className="dropdown-item" onSelect={() => toast.success('New team group created')}>Create Team Group</DropdownMenu.Item>
        </DropdownMenu.Content></DropdownMenu.Portal>
      </DropdownMenu.Root>
    </section>
  )
}
