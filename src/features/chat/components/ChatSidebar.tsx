import { useEffect, useMemo, useRef, useState } from 'react'
import { Info, MoreVertical, Search, Users, Bell, X } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { toast } from 'sonner'
import { useTeamWorkspaceStore } from '../../team-workspace/store/teamWorkspaceStore'
import { MessageItem } from './MessageItem'
import { MessageComposer } from './MessageComposer'
import { TypingIndicator } from './TypingIndicator'

interface Props { workspaceName: string; collapsed: boolean }

export function ChatSidebar({ workspaceName, collapsed }: Props) {
  const messages = useTeamWorkspaceStore((state) => state.messages)
  const members = useTeamWorkspaceStore((state) => state.members)
  const memberCount = useTeamWorkspaceStore((state) => state.memberCount)
  const addMessage = useTeamWorkspaceStore((state) => state.addMessage)
  const toggleReaction = useTeamWorkspaceStore((state) => state.toggleReaction)
  const [searchOpen, setSearchOpen] = useState(false)
  const [messageSearch, setMessageSearch] = useState('')
  const timeline = useRef<HTMLDivElement>(null)
  const messageMembers = useMemo(() => new Map(members.map((member) => [member.id, member])), [members])
  const visibleMessages = messages.filter((message) => message.content.toLowerCase().includes(messageSearch.toLowerCase()))

  useEffect(() => {
    if (timeline.current) timeline.current.scrollTop = timeline.current.scrollHeight
  }, [messages.length])

  if (collapsed) return null

  return (
    <aside className="chat-sidebar">
      <header className="chat-sidebar-header">
        <div className="chat-team-avatars">{members.slice(0, 3).map((member) => <img key={member.id} src={member.avatar} alt="" />)}</div>
        <div className="chat-workspace-name"><strong>{workspaceName}</strong><span>{memberCount} members</span></div>
        <div className="chat-header-actions">
          <button type="button" className="chat-header-icon" aria-label="Search messages" onClick={() => setSearchOpen(!searchOpen)}>{searchOpen ? <X size={17} /> : <Search size={17} />}</button>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild><button type="button" className="chat-header-icon" aria-label="Workspace options"><MoreVertical size={18} /></button></DropdownMenu.Trigger>
            <DropdownMenu.Portal><DropdownMenu.Content className="dropdown-content" align="end" sideOffset={7}>
              <DropdownMenu.Item className="dropdown-item" onSelect={() => toast.info(`${memberCount} workspace members`)}><Users size={15} />View members</DropdownMenu.Item>
              <DropdownMenu.Item className="dropdown-item" onSelect={() => toast.info(`${workspaceName} workspace`)}><Info size={15} />Workspace information</DropdownMenu.Item>
              <DropdownMenu.Item className="dropdown-item" onSelect={() => toast.success('Notification preferences opened')}><Bell size={15} />Notification preferences</DropdownMenu.Item>
            </DropdownMenu.Content></DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </header>
      {searchOpen && <div className="chat-search"><Search size={15} /><input autoFocus value={messageSearch} onChange={(event) => setMessageSearch(event.target.value)} placeholder="Search messages..." /></div>}
      <div className="chat-timeline" ref={timeline}>
        {visibleMessages.map((message) => <MessageItem key={message.id} message={message} member={messageMembers.get(message.senderId)} onReact={toggleReaction} />)}
        {!visibleMessages.length && <div className="chat-empty">No messages match your search.</div>}
      </div>
      <TypingIndicator />
      <MessageComposer onSend={addMessage} />
    </aside>
  )
}
