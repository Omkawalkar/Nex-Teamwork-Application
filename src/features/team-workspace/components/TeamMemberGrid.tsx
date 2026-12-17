import type { TeamMember } from '../types/teamWorkspace.types'
import { TeamMemberCard } from './TeamMemberCard'

interface Props {
  members: TeamMember[]
  onOpenEditor: (member: TeamMember) => void
  onProfile: (member: TeamMember) => void
  onMessage: (member: TeamMember) => void
  onActivity: (member: TeamMember) => void
  onEdit: (member: TeamMember) => void
  onRemove: (member: TeamMember) => void
}

export function TeamMemberGrid(props: Props) {
  if (!props.members.length) return <div className="members-empty">No team members to show.</div>
  return <div className="team-member-grid">{props.members.map((member) => <TeamMemberCard key={member.id} member={member} onOpenEditor={props.onOpenEditor} onProfile={props.onProfile} onMessage={props.onMessage} onActivity={props.onActivity} onEdit={props.onEdit} onRemove={props.onRemove} />)}</div>
}
