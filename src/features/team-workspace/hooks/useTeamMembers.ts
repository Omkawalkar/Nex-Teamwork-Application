import { useTeamWorkspaceStore } from '../store/teamWorkspaceStore'

export const useTeamMembers = () => useTeamWorkspaceStore((state) => state.members)
