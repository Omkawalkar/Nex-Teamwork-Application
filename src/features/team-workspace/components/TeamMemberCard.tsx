import { useState } from 'react'
import { MessageSquare, MoreVertical, UserRound, Activity, Shield } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import type { TeamMember } from '../types/teamWorkspace.types'

interface Props {
  member: TeamMember
  onOpenEditor: (member: TeamMember) => void
  onProfile: (member: TeamMember) => void
  onMessage: (member: TeamMember) => void
  onActivity: (member: TeamMember) => void
  onEdit: (member: TeamMember) => void
  onRemove: (member: TeamMember) => void
}

export function TeamMemberCard({ member, onOpenEditor, onProfile, onMessage, onActivity, onEdit, onRemove }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <article className="team-member-card">
      <button type="button" className="member-card-main member-card-open" aria-label={`Open ${member.name}'s document`} onClick={() => onOpenEditor(member)}>
        <div className="member-photo-wrap"><img className="member-photo" src={member.avatar} alt={`${member.name} profile`} /></div>
        <div className="member-details">
          <div className={`presence-badge status-${member.status}`}><span />{member.status === 'away' ? 'Away' : member.status[0].toUpperCase() + member.status.slice(1)}</div>
          <strong className="member-name">{member.name}</strong>
          <span className="member-designation">{member.designation}</span>
          <p>{member.description}</p>
        </div>
      </button>
      <div onClick={(event) => event.stopPropagation()}>
      <DropdownMenu.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <DropdownMenu.Trigger asChild><button type="button" className="member-overflow" aria-label={`More options for ${member.name}`}><MoreVertical size={17} /></button></DropdownMenu.Trigger>
        <DropdownMenu.Portal><DropdownMenu.Content className="dropdown-content" align="end" sideOffset={7}>
          <DropdownMenu.Item className="dropdown-item" onSelect={() => onProfile(member)}><UserRound size={15} />View Profile</DropdownMenu.Item>
          <DropdownMenu.Item className="dropdown-item" onSelect={() => onMessage(member)}><MessageSquare size={15} />Send Message</DropdownMenu.Item>
          <DropdownMenu.Item className="dropdown-item" onSelect={() => onActivity(member)}><Activity size={15} />View Activity</DropdownMenu.Item>
          <DropdownMenu.Item className="dropdown-item" onSelect={() => onEdit(member)}><Shield size={15} />Change Role</DropdownMenu.Item>
          {member.id !== 'self' && <><DropdownMenu.Separator className="dropdown-separator" /><DropdownMenu.Item className="dropdown-item danger" onSelect={() => onRemove(member)}>Remove Member</DropdownMenu.Item></>}
        </DropdownMenu.Content></DropdownMenu.Portal>
      </DropdownMenu.Root>
      </div>
      <div className="member-card-footer">
        <button type="button" onClick={(event) => { event.stopPropagation(); onMessage(member) }}><MessageSquare size={14} />Message</button>
        <button type="button" onClick={(event) => { event.stopPropagation(); onProfile(member) }}><UserRound size={14} />View Profile</button>
      </div>
    </article>
  )
}
