import { Bookmark, CheckCircle2, FilePlus2, FileText, Presentation } from 'lucide-react'

export type WorkspaceTool = 'PPT' | 'Task' | 'Research' | 'Saved'

interface Props { selected: WorkspaceTool | null; onSelect: (tool: WorkspaceTool | null) => void; onNewDocument: () => void }

const tools: { name: WorkspaceTool; icon: typeof Presentation; color: string }[] = [
  { name: 'PPT', icon: Presentation, color: 'tool-orange' },
  { name: 'Task', icon: CheckCircle2, color: 'tool-blue' },
  { name: 'Research', icon: FileText, color: 'tool-green' },
  { name: 'Saved', icon: Bookmark, color: 'tool-amber' },
]

export function WorkspaceToolbar({ selected, onSelect, onNewDocument }: Props) {
  return (
    <div className="workspace-tools">
      <button type="button" className="new-document-button" onClick={onNewDocument}><FilePlus2 size={16} />New Document</button>
      {tools.map(({ name, icon: Icon, color }) => <button key={name} type="button" className={`tool-pill ${selected === name ? 'selected' : ''}`} onClick={() => onSelect(selected === name ? null : name)}><Icon size={15} className={color} />{name}</button>)}
    </div>
  )
}
