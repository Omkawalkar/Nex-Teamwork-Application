import { Bookmark, CheckCircle2, FileText, Presentation, Search } from 'lucide-react'
import { format } from 'date-fns'
import type { WorkspaceDocument } from '../types/teamWorkspace.types'
import type { WorkspaceTool } from './WorkspaceToolbar'

interface Props {
  tool: WorkspaceTool
  documents: WorkspaceDocument[]
  onSave: (id: string) => void
}

const tasks = [
  { title: 'Review research findings', owner: 'Sarah Chen', status: 'In progress' },
  { title: 'Finalize presentation summary', owner: 'James Carter', status: 'To do' },
  { title: 'Add technical notes', owner: 'David Kumar', status: 'Done' },
]

export function WorkspaceResources({ tool, documents, onSave }: Props) {
  if (tool === 'Task') return <section className="resource-panel"><div className="resource-panel-heading"><div><h3>Workspace Tasks</h3><p>Tasks shared by your team.</p></div><CheckCircle2 size={19} /></div><div className="task-list">{tasks.map((task) => <div key={task.title} className="task-row"><span className="task-check"><CheckCircle2 size={17} /></span><span className="task-title">{task.title}<small>{task.owner}</small></span><span className={`task-status ${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span></div>)}</div></section>

  const filtered = documents.filter((document) => {
    if (tool === 'PPT') return document.type === 'Presentation'
    if (tool === 'Research') return document.type === 'Research'
    return document.saved
  })

  return (
    <section className="resource-panel">
      <div className="resource-panel-heading"><div><h3>{tool === 'PPT' ? 'Presentation Resources' : tool === 'Research' ? 'Research Resources' : 'Saved Resources'}</h3><p>{tool === 'Saved' ? 'Resources bookmarked by your team.' : 'Documents and resources in this workspace.'}</p></div><Search size={18} /></div>
      {filtered.length ? <div className="document-list">{filtered.map((document) => {
        const Icon = document.type === 'Presentation' ? Presentation : FileText
        return <article className="document-row" key={document.id}><span className={`document-type-icon ${document.type === 'Presentation' ? 'presentation' : ''}`}><Icon size={18} /></span><span className="document-row-copy"><strong>{document.name}</strong><small>{document.description || document.type} · {document.createdBy} · {format(new Date(document.createdAt), 'MMM d')}</small></span><button type="button" className={`save-document-button ${document.saved ? 'saved' : ''}`} onClick={() => onSave(document.id)} aria-label={document.saved ? 'Remove from saved' : 'Save document'}><Bookmark size={16} fill={document.saved ? 'currentColor' : 'none'} /></button></article>
      })}</div> : <div className="resource-empty">No resources here yet.</div>}
    </section>
  )
}
