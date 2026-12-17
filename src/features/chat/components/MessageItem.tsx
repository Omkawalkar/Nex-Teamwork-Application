import { CheckCheck } from 'lucide-react'
import type { ChatMessage, TeamMember } from '../../team-workspace/types/teamWorkspace.types'
import { AttachmentCard } from './AttachmentCard'
import { MessageReactions } from './MessageReactions'

interface Props {
  message: ChatMessage
  member?: TeamMember
  onReact: (messageId: string, emoji: string) => void
}

export function MessageItem({ message, member, onReact }: Props) {
  return (
    <article className={`chat-message ${message.outgoing ? 'outgoing-message' : ''}`}>
      {!message.outgoing && <img className="chat-avatar" src={member?.avatar} alt="" />}
      <div className="message-content">
        {!message.outgoing && <div className="message-meta"><strong>{member?.name ?? 'Team member'}</strong><time>{message.timestamp}</time></div>}
        {message.outgoing && <div className="message-meta outgoing-meta"><time>{message.timestamp}</time>{message.delivered && <CheckCheck size={13} />}</div>}
        <div className="message-bubble">{message.content}{message.attachment && <AttachmentCard attachment={message.attachment} />}</div>
        <MessageReactions reactions={message.reactions} onReact={(emoji) => onReact(message.id, emoji)} />
      </div>
      {message.outgoing && <img className="chat-avatar outgoing-avatar" src={member?.avatar} alt="" />}
    </article>
  )
}
