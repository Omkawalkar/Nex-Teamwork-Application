import { technicalNotesAttachment } from '../../team-workspace/data/attachments.mock'
import type { ChatMessage } from '../../team-workspace/types/teamWorkspace.types'

export const initialMessages: ChatMessage[] = [
  { id: 'message-1', senderId: 'sarah', timestamp: '10:32 AM', content: "Can we review the latest research before tomorrow's meeting?", type: 'text', reactions: [{ emoji: '👍', count: 4, reacted: false }, { emoji: '❤️', count: 2, reacted: false }] },
  { id: 'message-2', senderId: 'alex', timestamp: '10:34 AM', content: "Yes, I'll review it this afternoon.", type: 'text', reactions: [{ emoji: '👍', count: 3, reacted: false }] },
  { id: 'message-3', senderId: 'david', timestamp: '10:36 AM', content: "I've added the technical notes to the document.", type: 'attachment', attachment: technicalNotesAttachment, reactions: [{ emoji: '👍', count: 5, reacted: false }, { emoji: '❤️', count: 1, reacted: false }] },
  { id: 'message-4', senderId: 'emily', timestamp: '10:38 AM', content: "Perfect. I'll check the research findings as well.", type: 'text', reactions: [{ emoji: '👍', count: 2, reacted: false }] },
  { id: 'message-5', senderId: 'james', timestamp: '10:40 AM', content: "I'll prepare the presentation summary.", type: 'text', reactions: [{ emoji: '👍', count: 3, reacted: false }] },
  { id: 'message-6', senderId: 'self', timestamp: '10:42 AM', content: "Great. Let's finalize everything before the meeting. 😊", type: 'text', reactions: [{ emoji: '👍', count: 3, reacted: false }, { emoji: '❤️', count: 1, reacted: false }], outgoing: true, delivered: true },
]
