import type { Workspace } from '../types/workspace.types'
import { WorkspaceCard } from './WorkspaceCard'

interface Props {
  workspaces: Workspace[]
  view: 'grid' | 'list'
  onBookmark: (workspace: Workspace) => void
  onEdit: (workspace: Workspace) => void
  onDuplicate: (workspace: Workspace) => void
  onArchive: (workspace: Workspace) => void
  onDelete: (workspace: Workspace) => void
}

export function WorkspaceGrid({ workspaces, view, ...actions }: Props) {
  return (
    <div className={view === 'grid' ? 'workspace-grid' : 'workspace-list'}>
      {workspaces.map((workspace) => <WorkspaceCard key={workspace.id} workspace={workspace} list={view === 'list'} {...actions} />)}
    </div>
  )
}
