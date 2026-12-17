import { documentStorageService } from './documentStorageService'
import type { EditorDocument } from '../types/document.types'

export const documentService = {
  getDocument: (workspaceId: string, memberId: string, documentId: string, memberName: string) =>
    documentStorageService.get(workspaceId, memberId, documentId, memberName),
  saveDocument: (document: EditorDocument) => documentStorageService.save(document),
  toggleSavedItem: (document: EditorDocument) => documentStorageService.toggleSaved(document),
}
