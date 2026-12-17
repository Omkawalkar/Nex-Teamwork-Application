import type { TeamMember } from '../types/teamWorkspace.types'

export const initialTeamMembers: TeamMember[] = [
  { id: 'alex', name: 'Alex Morgan', email: 'alex@nex.local', avatar: 'https://i.pravatar.cc/100?img=12', role: 'Admin', designation: 'Product Manager', status: 'online', description: 'Product strategy, roadmap and team coordination.' },
  { id: 'sarah', name: 'Sarah Chen', email: 'sarah.chen@nex.local', avatar: 'https://i.pravatar.cc/100?img=47', role: 'Member', designation: 'Designer', status: 'online', description: 'UI/UX design, product experiences and branding.' },
  { id: 'david', name: 'David Kumar', email: 'david.kumar@nex.local', avatar: 'https://i.pravatar.cc/100?img=11', role: 'Member', designation: 'Developer', status: 'away', description: 'Frontend development, features and integrations.' },
  { id: 'emily', name: 'Emily Stone', email: 'emily.stone@nex.local', avatar: 'https://i.pravatar.cc/100?img=44', role: 'Member', designation: 'Researcher', status: 'online', description: 'User research, insights and market analysis.' },
  { id: 'james', name: 'James Carter', email: 'james.carter@nex.local', avatar: 'https://i.pravatar.cc/100?img=13', role: 'Member', designation: 'Marketing', status: 'offline', description: 'Marketing strategy, campaigns and growth.' },
  { id: 'self', name: 'You', email: 'alex@nex.local', avatar: 'https://i.pravatar.cc/100?img=12', role: 'Admin', designation: 'Workspace member', status: 'online', description: 'Your profile in this workspace.' },
]
