import { Download, FileText } from 'lucide-react'
import type { Attachment } from '../../team-workspace/types/teamWorkspace.types'

export function AttachmentCard({ attachment }: { attachment: Attachment }) {
  return (
    <a className="chat-attachment" href={attachment.url} download={attachment.name} aria-label={`Download ${attachment.name}`}>
      <span className="attachment-file-icon"><FileText size={17} /></span>
      <span className="attachment-copy"><strong>{attachment.name}</strong><small>{attachment.size}</small></span>
      <Download size={15} className="attachment-download" />
    </a>
  )
}
