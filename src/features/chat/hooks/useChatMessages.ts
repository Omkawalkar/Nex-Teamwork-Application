import { useTeamWorkspaceStore } from '../../team-workspace/store/teamWorkspaceStore'

export const useChatMessages = () => useTeamWorkspaceStore((state) => state.messages)
