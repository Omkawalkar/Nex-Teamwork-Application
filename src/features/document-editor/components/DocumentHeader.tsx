import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Redo2, Star, Undo2 } from 'lucide-react'
import { NexBrand } from '../../../components/common/NexBrand'
import type { EditorDocument, SaveStatus } from '../types/document.types'
import type { TeamMember } from '../../team-workspace/types/teamWorkspace.types'

interface Props {
  member: TeamMember
  document: EditorDocument
  status: SaveStatus
  onUndo: () => void
  onRedo: () => void
  onSave: () => void
  onToggleSaved: () => void
  onExport: () => void
}

const statusText: Record<SaveStatus, string> = {
  saving: 'Saving...',
  saved: 'Saved in this browser',
  unsaved: 'Unsaved changes',
  failed: 'Save failed',
}

export function DocumentHeader({ member, document, status, onUndo, onRedo, onSave, onToggleSaved, onExport }: Props) {
  const navigate = useNavigate()
  return (
    <header className="document-header">
      <div className="document-header-left">
        <button type="button" className="document-back-button" aria-label="Back to team workspace" onClick={() => navigate(`/workspaces/${document.workspaceId}`)}><ArrowLeft size={17} /></button>
        <NexBrand className="document-brand" />
        <span className="document-header-divider" />
        <div className="document-author-avatar"><img src={member.avatar} alt="" /><span /></div>
        <div className="document-header-details">
          <strong>{document.title}</strong>
          <span>{member.name} · {member.designation} · <i className={`save-status-dot ${status}`} />{statusText[status]}</span>
        </div>
      </div>
      <div className="document-header-actions">
        <button type="button" className="document-header-icon" aria-label="Undo" onClick={onUndo}><Undo2 size={16} /></button>
        <button type="button" className="document-header-icon" aria-label="Redo" onClick={onRedo}><Redo2 size={16} /></button>
        <button type="button" className={`document-header-button ${document.savedItem ? 'is-saved' : ''}`} onClick={onToggleSaved}><Star size={15} fill={document.savedItem ? 'currentColor' : 'none'} />Save item</button>
        <button type="button" className="document-header-button save-now" onClick={onSave}>Save now</button>
        <button type="button" className="document-export-button" onClick={onExport}><Download size={15} />Export PDF</button>
      </div>
    </header>
  )
}
