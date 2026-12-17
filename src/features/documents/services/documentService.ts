import { useTeamWorkspaceStore } from '../../team-workspace/store/teamWorkspaceStore'
import type { WorkspaceDocument } from '../../team-workspace/types/teamWorkspace.types'

export const documentService = {
  getDocuments: (): WorkspaceDocument[] => useTeamWorkspaceStore.getState().documents,
  createDocument: (document: WorkspaceDocument) => useTeamWorkspaceStore.getState().addDocument(document),
  toggleSaved: (documentId: string) => useTeamWorkspaceStore.getState().toggleSaved(documentId),
}
