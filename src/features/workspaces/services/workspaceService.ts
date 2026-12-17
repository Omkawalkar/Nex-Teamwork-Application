import type { Workspace } from '../types/workspace.types'

export interface WorkspaceService {
  list: () => Promise<Workspace[]>
}

export const workspaceService: WorkspaceService = {
  async list() {
    return []
  },
}
