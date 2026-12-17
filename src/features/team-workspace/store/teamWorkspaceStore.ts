import { create } from 'zustand'
import { localStorageService } from '../../../services/storage/localStorageService'
import { initialDocuments } from '../data/documents.mock'
import { initialTeamMembers } from '../data/teamMembers.mock'
import { initialMessages } from '../../chat/data/messages.mock'
import type { ChatMessage, TeamMember, WorkspaceDocument } from '../types/teamWorkspace.types'

const STORAGE_KEY = 'nex.teamWorkspace.v1'

interface PersistedTeamState {
  members: TeamMember[]
  memberCount: number
  messages: ChatMessage[]
  documents: WorkspaceDocument[]
}

interface TeamWorkspaceStore extends PersistedTeamState {
  addMessage: (message: ChatMessage) => void
  toggleReaction: (messageId: string, emoji: string) => void
  addMember: (member: TeamMember) => void
  updateMember: (member: TeamMember) => void
  removeMember: (memberId: string) => void
  addDocument: (document: WorkspaceDocument) => void
  toggleSaved: (documentId: string) => void
}

const initialState = localStorageService.get<PersistedTeamState>(STORAGE_KEY, {
  members: initialTeamMembers,
  memberCount: 5,
  messages: initialMessages,
  documents: initialDocuments,
})

const persist = (state: PersistedTeamState) => localStorageService.set(STORAGE_KEY, state)

export const useTeamWorkspaceStore = create<TeamWorkspaceStore>((set, get) => ({
  ...initialState,
  addMessage: (message) => {
    const next = { ...get(), messages: [...get().messages, message] }
    persist(next)
    set({ messages: next.messages })
  },
  toggleReaction: (messageId, emoji) => {
    const messages = get().messages.map((message) => {
      if (message.id !== messageId) return message
      const reaction = message.reactions.find((item) => item.emoji === emoji)
      if (!reaction) return { ...message, reactions: [...message.reactions, { emoji, count: 1, reacted: true }] }
      return {
        ...message,
        reactions: message.reactions.map((item) => item.emoji !== emoji ? item : {
          ...item,
          count: Math.max(0, item.count + (item.reacted ? -1 : 1)),
          reacted: !item.reacted,
        }).filter((item) => item.count > 0),
      }
    })
    persist({ ...get(), messages })
    set({ messages })
  },
  addMember: (member) => {
    const members = [...get().members, member]
    const memberCount = get().memberCount + 1
    persist({ ...get(), members, memberCount })
    set({ members, memberCount })
  },
  updateMember: (member) => {
    const members = get().members.map((item) => item.id === member.id ? member : item)
    persist({ ...get(), members })
    set({ members })
  },
  removeMember: (memberId) => {
    const members = get().members.filter((item) => item.id !== memberId)
    const memberCount = Math.max(0, get().memberCount - 1)
    persist({ ...get(), members, memberCount })
    set({ members, memberCount })
  },
  addDocument: (document) => {
    const documents = [document, ...get().documents]
    persist({ ...get(), documents })
    set({ documents })
  },
  toggleSaved: (documentId) => {
    const documents = get().documents.map((item) => item.id === documentId ? { ...item, saved: !item.saved } : item)
    persist({ ...get(), documents })
    set({ documents })
  },
}))
