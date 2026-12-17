import { useState } from 'react'
import * as AlertDialog from '@radix-ui/react-alert-dialog'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { WorkspaceToolbar } from '../components/WorkspaceToolbar'
import { WorkspaceGrid } from '../components/WorkspaceGrid'
import { CreateWorkspaceModal } from '../components/CreateWorkspaceModal'
import { useWorkspaceFilters } from '../hooks/useWorkspaceFilters'
import { useWorkspaceStore } from '../store/workspaceStore'
import type { Workspace } from '../types/workspace.types'

export function WorkspacesPage() {
  const workspaces = useWorkspaceFilters()
  const view = useWorkspaceStore((state) => state.view)
  const addWorkspace = useWorkspaceStore((state) => state.addWorkspace)
  const updateWorkspace = useWorkspaceStore((state) => state.updateWorkspace)
  const deleteWorkspace = useWorkspaceStore((state) => state.deleteWorkspace)
  const toggleBookmark = useWorkspaceStore((state) => state.toggleBookmark)
  const duplicateWorkspace = useWorkspaceStore((state) => state.duplicateWorkspace)
  const archiveWorkspace = useWorkspaceStore((state) => state.archiveWorkspace)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingWorkspace, setEditingWorkspace] = useState<Workspace>()
  const [pendingDelete, setPendingDelete] = useState<Workspace>()

  const openCreate = () => { setEditingWorkspace(undefined); setModalOpen(true) }
  const openEdit = (workspace: Workspace) => { setEditingWorkspace(workspace); setModalOpen(true) }
  const submitModal = (workspace: Workspace) => {
    if (editingWorkspace) {
      updateWorkspace(workspace)
      toast.success('Workspace updated')
    } else {
      addWorkspace(workspace)
      toast.success('Workspace created')
    }
  }

  return (
    <div className="workspaces-page">
      <section className="hero-section">
        <h1>Your Workspaces</h1>
        <p>Create, manage, and switch between your workspaces.</p>
        <button type="button" className="new-workspace-button" onClick={openCreate}><Plus size={18} />New Workspace</button>
      </section>
      <section className="workspace-section">
        <WorkspaceToolbar />
        {workspaces.length ? (
          <WorkspaceGrid workspaces={workspaces} view={view}
            onBookmark={(workspace) => { toggleBookmark(workspace.id); toast.success(workspace.bookmarked ? 'Bookmark removed' : 'Workspace bookmarked') }}
            onEdit={openEdit}
            onDuplicate={(workspace) => { duplicateWorkspace(workspace.id); toast.success('Workspace duplicated') }}
            onArchive={(workspace) => { archiveWorkspace(workspace.id); toast.success('Workspace archived') }}
            onDelete={setPendingDelete}
          />
        ) : <div className="empty-state"><h2>No workspaces found</h2><p>Try a different search or create a new workspace.</p><button type="button" onClick={openCreate}>Create workspace</button></div>}
      </section>
      <CreateWorkspaceModal open={modalOpen} onOpenChange={setModalOpen} workspace={editingWorkspace} onSubmit={submitModal} />
      <AlertDialog.Root open={Boolean(pendingDelete)} onOpenChange={(open) => !open && setPendingDelete(undefined)}>
        <AlertDialog.Portal><AlertDialog.Overlay className="modal-overlay" /><AlertDialog.Content className="confirm-dialog">
          <AlertDialog.Title>Delete workspace?</AlertDialog.Title>
          <AlertDialog.Description>Are you sure you want to delete “{pendingDelete?.name}”? This action cannot be undone.</AlertDialog.Description>
          <div className="modal-actions"><AlertDialog.Cancel asChild><button type="button" className="secondary-button">Cancel</button></AlertDialog.Cancel><AlertDialog.Action asChild><button type="button" className="delete-button" onClick={() => { if (pendingDelete) { deleteWorkspace(pendingDelete.id); toast.success('Workspace deleted'); setPendingDelete(undefined) } }}>Delete workspace</button></AlertDialog.Action></div>
        </AlertDialog.Content></AlertDialog.Portal>
      </AlertDialog.Root>
    </div>
  )
}
