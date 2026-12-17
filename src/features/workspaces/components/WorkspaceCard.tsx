import { ArrowRight, Bookmark, MoreVertical, Pencil, Copy, Archive, Trash2 } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { useNavigate } from 'react-router-dom'
import type { Workspace } from '../types/workspace.types'

interface Props {
  workspace: Workspace
  onBookmark: (workspace: Workspace) => void
  onEdit: (workspace: Workspace) => void
  onDuplicate: (workspace: Workspace) => void
  onArchive: (workspace: Workspace) => void
  onDelete: (workspace: Workspace) => void
  list?: boolean
}

const avatarColors = ['avatar-teal', 'avatar-purple', 'avatar-orange', 'avatar-blue']

export function WorkspaceCard({ workspace, onBookmark, onEdit, onDuplicate, onArchive, onDelete, list }: Props) {
  const navigate = useNavigate()
  const overflow = workspace.members === 1 ? [] : Array.from({ length: Math.min(3, workspace.overflow) }, (_, index) => index)
  return (
    <article className={`workspace-card ${workspace.id === 'design-team' ? 'elevated-card' : ''} ${list ? 'workspace-card-list' : ''}`}>
      <div className="card-header">
        <div className={`workspace-badge badge-${workspace.color}`}>{workspace.initials}</div>
        <div className="card-actions">
          {workspace.id === 'product-team' && <button type="button" className={`bookmark-button ${workspace.bookmarked ? 'bookmarked' : ''}`} aria-label={workspace.bookmarked ? 'Remove bookmark' : 'Bookmark workspace'} onClick={() => onBookmark(workspace)}><Bookmark size={18} fill={workspace.bookmarked ? 'currentColor' : 'none'} /></button>}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild><button className="card-menu-button" type="button" aria-label={`Actions for ${workspace.name}`}><MoreVertical size={18} /></button></DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content className="dropdown-content card-dropdown" align="end" sideOffset={8}>
                <DropdownMenu.Item className="dropdown-item" onSelect={() => onEdit(workspace)}><Pencil size={15} />Edit workspace</DropdownMenu.Item>
                <DropdownMenu.Item className="dropdown-item" onSelect={() => onDuplicate(workspace)}><Copy size={15} />Duplicate workspace</DropdownMenu.Item>
                <DropdownMenu.Item className="dropdown-item" onSelect={() => onArchive(workspace)}><Archive size={15} />Archive workspace</DropdownMenu.Item>
                <DropdownMenu.Separator className="dropdown-separator" />
                <DropdownMenu.Item className="dropdown-item danger" onSelect={() => onDelete(workspace)}><Trash2 size={15} />Delete workspace</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
      <div className="card-content">
        <h2>{workspace.name}</h2>
        <p>{workspace.description}</p>
      </div>
      <div className="member-row">
        <div className="avatar-stack">
          {overflow.map((_, index) => <span key={index} className={`member-avatar ${avatarColors[index]}`}>{['AK', 'JL', 'MP'][index]}</span>)}
          {workspace.members === 1 && <span className="member-avatar avatar-teal">AM</span>}
          {workspace.overflow > 0 && <span className="member-avatar overflow-avatar">+{workspace.overflow}</span>}
        </div>
        <span className="member-count">{workspace.members} {workspace.members === 1 ? 'member' : 'members'}</span>
      </div>
      <div className="status-row"><span className="active-dot" /><span>{workspace.activity}</span></div>
      <button type="button" className="open-workspace-button" onClick={() => navigate(`/workspaces/${workspace.id}`)}>Open Workspace <ArrowRight size={16} /></button>
    </article>
  )
}
