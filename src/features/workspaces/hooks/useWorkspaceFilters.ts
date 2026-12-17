import { useMemo } from 'react'
import { useWorkspaceStore } from '../store/workspaceStore'

export function useWorkspaceFilters() {
  const workspaces = useWorkspaceStore((state) => state.workspaces)
  const search = useWorkspaceStore((state) => state.search)
  const sort = useWorkspaceStore((state) => state.sort)

  return useMemo(() => {
    const normalized = search.trim().toLowerCase()
    const filtered = workspaces.filter((workspace) =>
      !workspace.archived &&
      (!normalized || workspace.name.toLowerCase().includes(normalized) || workspace.description.toLowerCase().includes(normalized)),
    )

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case 'Recently Created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case 'Name A–Z':
          return a.name.localeCompare(b.name)
        case 'Name Z–A':
          return b.name.localeCompare(a.name)
        case 'Most Members':
          return b.members - a.members
        default:
          return a.activityMinutes - b.activityMinutes
      }
    })
  }, [workspaces, search, sort])
}
