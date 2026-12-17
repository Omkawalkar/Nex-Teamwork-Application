import { useRef, useState, type KeyboardEvent } from 'react'
import { AtSign, Paperclip, Send, Smile } from 'lucide-react'
import { toast } from 'sonner'
import type { ChatMessage } from '../../team-workspace/types/teamWorkspace.types'

interface Props {
  onSend: (message: ChatMessage) => void
}

export function MessageComposer({ onSend }: Props) {
  const [text, setText] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)

  const send = () => {
    const content = text.trim()
    if (!content) return
    onSend({ id: `message-${Date.now()}`, senderId: 'self', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), content, type: 'text', reactions: [], outgoing: true, delivered: true })
    setText('')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      send()
    }
  }

  const attachFile = (file?: File) => {
    if (!file) return
    const attachment = { id: `attachment-${Date.now()}`, name: file.name, size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`, type: file.type || 'application/octet-stream', url: URL.createObjectURL(file) }
    onSend({ id: `message-${Date.now()}`, senderId: 'self', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), content: 'Shared an attachment', type: 'attachment', attachment, reactions: [], outgoing: true, delivered: true })
    toast.success(`${file.name} attached`)
  }

  return (
    <div className="composer-wrap">
      <input ref={fileInput} className="visually-hidden" type="file" onChange={(event) => attachFile(event.target.files?.[0])} />
      <div className="message-composer">
        <button type="button" aria-label="Attach file" onClick={() => fileInput.current?.click()}><Paperclip size={17} /></button>
        <textarea value={text} onChange={(event) => setText(event.target.value)} onKeyDown={handleKeyDown} placeholder="Write a message..." rows={1} />
        <button type="button" aria-label="Add emoji" onClick={() => setText((current) => `${current}😊`)}><Smile size={17} /></button>
        <button type="button" aria-label="Mention a team member" onClick={() => setText((current) => `${current}@`)}><AtSign size={17} /></button>
        <button type="button" className="send-message-button" aria-label="Send message" onClick={send}><Send size={16} /></button>
      </div>
    </div>
  )
}
