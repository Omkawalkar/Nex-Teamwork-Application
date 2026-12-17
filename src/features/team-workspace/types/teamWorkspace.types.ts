export type MemberStatus = 'online' | 'offline' | 'away'

export interface TeamMember {
  id: string
  name: string
  email: string
  avatar: string
  role: string
  designation: string
  status: MemberStatus
  description: string
}

export interface Attachment {
  id: string
  name: string
  size: string
  type: string
  url?: string
}

export interface Reaction {
  emoji: string
  count: number
  reacted: boolean
}

export interface ChatMessage {
  id: string
  senderId: string
  content: string
  timestamp: string
  type: 'text' | 'attachment'
  reactions: Reaction[]
  attachment?: Attachment
  outgoing?: boolean
  delivered?: boolean
}

export type DocumentType = 'General Document' | 'Presentation' | 'Research' | 'Meeting Notes' | 'Project Report'

export interface WorkspaceDocument {
  id: string
  name: string
  description: string
  type: DocumentType
  createdBy: string
  createdAt: string
  visibility: 'private' | 'team'
  saved: boolean
}
