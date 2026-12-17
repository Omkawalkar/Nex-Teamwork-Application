import { ChevronDown, Grid2X2, List, Search } from 'lucide-react'
import { useWorkspaceStore } from '../store/workspaceStore'
import type { WorkspaceSort } from '../types/workspace.types'

export function WorkspaceToolbar() {
  const search = useWorkspaceStore((state) => state.search)
  const sort = useWorkspaceStore((state) => state.sort)
  const view = useWorkspaceStore((state) => state.view)
  const setSearch = useWorkspaceStore((state) => state.setSearch)
  const setSort = useWorkspaceStore((state) => state.setSort)
  const setView = useWorkspaceStore((state) => state.setView)

  return (
    <div className="workspace-toolbar">
      <label className="workspace-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search workspaces..." /></label>
      <div className="toolbar-actions">
        <label className="sort-select"><span>Sort by:</span><select value={sort} onChange={(event) => setSort(event.target.value as WorkspaceSort)}><option>Last Active</option><option>Recently Created</option><option>Name A–Z</option><option>Name Z–A</option><option>Most Members</option></select><ChevronDown size={15} /></label>
        <div className="view-divider" />
        <div className="view-toggle" aria-label="View layout">
          <button type="button" className={view === 'list' ? 'active' : ''} aria-label="List view" onClick={() => setView('list')}><List size={18} /></button>
          <button type="button" className={view === 'grid' ? 'active' : ''} aria-label="Grid view" onClick={() => setView('grid')}><Grid2X2 size={17} /></button>
        </div>
      </div>
    </div>
  )
}
