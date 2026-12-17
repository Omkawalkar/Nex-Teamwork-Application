import { useWorkspaceStore } from '../store/workspaceStore'

export function useWorkspaces() {
  return useWorkspaceStore((state) => state.workspaces)
}
