import { useTeamWorkspaceStore } from '../store/teamWorkspaceStore'
import type { TeamMember } from '../types/teamWorkspace.types'

export const teamMemberService = {
  getMembers: (): TeamMember[] => useTeamWorkspaceStore.getState().members,
  addMember: (member: TeamMember) => useTeamWorkspaceStore.getState().addMember(member),
  updateMember: (member: TeamMember) => useTeamWorkspaceStore.getState().updateMember(member),
  removeMember: (id: string) => useTeamWorkspaceStore.getState().removeMember(id),
}
