import { ChevronLeft, ChevronRight, FileText, FolderKanban, ListTree } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { OutlineHeading } from '../hooks/useDocumentOutline'
import type { Editor } from '@tiptap/react'

interface Props {
  workspaceId: string
  headings: OutlineHeading[]
  editor: Editor | null
  activeHeading: string
  onActiveHeading: (id: string) => void
  collapsed: boolean
  onCollapsedChange: (collapsed: boolean) => void
  outlineVisible: boolean
}

export function DocumentSidebar({ workspaceId, headings, editor, activeHeading, onActiveHeading, collapsed, onCollapsedChange, outlineVisible }: Props) {
  const goToHeading = (heading: OutlineHeading) => {
    if (!editor) return
    onActiveHeading(heading.id)
    editor.commands.setTextSelection(Math.min(heading.position + 1, editor.state.doc.content.size))
    const position = editor.view.domAtPos(Math.min(heading.position + 1, editor.state.doc.content.size))
    const element = position.node instanceof HTMLElement ? position.node : position.node.parentElement
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    editor.commands.focus()
  }

  return (
    <aside className={`document-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <button type="button" className="document-sidebar-collapse" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => onCollapsedChange(!collapsed)}>{collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}</button>
      {!collapsed && <nav aria-label="Document navigation">
        <Link className="editor-nav-link" to={`/workspaces/${workspaceId}`}><FolderKanban size={16} />Team workspace</Link>
        <a className="editor-nav-link active" href="#document-canvas"><FileText size={16} />Document</a>
        <div className="editor-nav-link outline-toggle"><ListTree size={16} />Document outline</div>
        {outlineVisible && <div className="document-outline">
          {headings.length ? headings.map((heading) => <button key={heading.id} type="button" className={`outline-heading level-${heading.level} ${activeHeading === heading.id ? 'selected' : ''}`} onClick={() => goToHeading(heading)} title={heading.text}>{heading.text}</button>) : <p>No headings yet. Add headings to create your document outline.</p>}
        </div>}
      </nav>}
    </aside>
  )
}
