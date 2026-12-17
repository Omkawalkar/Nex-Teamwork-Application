import { useTeamWorkspaceStore } from '../../team-workspace/store/teamWorkspaceStore'
import type { ChatMessage } from '../../team-workspace/types/teamWorkspace.types'

export const chatService = {
  getMessages: (): ChatMessage[] => useTeamWorkspaceStore.getState().messages,
  sendMessage: (message: ChatMessage) => useTeamWorkspaceStore.getState().addMessage(message),
  addReaction: (messageId: string, emoji: string) => useTeamWorkspaceStore.getState().toggleReaction(messageId, emoji),
}
