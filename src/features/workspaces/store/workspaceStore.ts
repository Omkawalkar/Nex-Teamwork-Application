import { create } from 'zustand'
import { defaultWorkspaces } from '../data/workspace.mock'
import type { Workspace, WorkspaceSort } from '../types/workspace.types'
import { localStorageService } from '../../../services/storage/localStorageService'

const STORAGE_KEY = 'nex.workspaces.v1'

interface WorkspaceStore {
  workspaces: Workspace[]
  search: string
  sort: WorkspaceSort
  view: 'grid' | 'list'
  setSearch: (value: string) => void
  setSort: (value: WorkspaceSort) => void
  setView: (value: 'grid' | 'list') => void
  addWorkspace: (workspace: Workspace) => void
  updateWorkspace: (workspace: Workspace) => void
  deleteWorkspace: (id: string) => void
  toggleBookmark: (id: string) => void
  duplicateWorkspace: (id: string) => void
  archiveWorkspace: (id: string) => void
}

const persist = (workspaces: Workspace[]) => localStorageService.set(STORAGE_KEY, workspaces)
const initial = localStorageService.get<Workspace[]>(STORAGE_KEY, defaultWorkspaces)

export const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  workspaces: initial,
  search: '',
  sort: 'Last Active',
  view: 'grid',
  setSearch: (search) => set({ search }),
  setSort: (sort) => set({ sort }),
  setView: (view) => set({ view }),
  addWorkspace: (workspace) => {
    const workspaces = [workspace, ...get().workspaces]
    persist(workspaces)
    set({ workspaces })
  },
  updateWorkspace: (workspace) => {
    const workspaces = get().workspaces.map((item) => item.id === workspace.id ? workspace : item)
    persist(workspaces)
    set({ workspaces })
  },
  deleteWorkspace: (id) => {
    const workspaces = get().workspaces.filter((item) => item.id !== id)
    persist(workspaces)
    set({ workspaces })
  },
  toggleBookmark: (id) => {
    const workspaces = get().workspaces.map((item) => item.id === id ? { ...item, bookmarked: !item.bookmarked } : item)
    persist(workspaces)
    set({ workspaces })
  },
  duplicateWorkspace: (id) => {
    const source = get().workspaces.find((item) => item.id === id)
    if (!source) return
    const copy: Workspace = {
      ...source,
      id: `${source.id}-copy-${Date.now()}`,
      name: `${source.name} Copy`,
      initials: source.initials,
      bookmarked: false,
      archived: false,
      createdAt: new Date().toISOString(),
    }
    const workspaces = [copy, ...get().workspaces]
    persist(workspaces)
    set({ workspaces })
  },
  archiveWorkspace: (id) => {
    const workspaces = get().workspaces.map((item) => item.id === id ? { ...item, archived: true } : item)
    persist(workspaces)
    set({ workspaces })
  },
}))
