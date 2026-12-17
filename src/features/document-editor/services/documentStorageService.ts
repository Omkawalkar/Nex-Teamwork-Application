import { localStorageService } from '../../../services/storage/localStorageService'
import { createInitialDocument } from '../data/documents.mock'
import type { EditorDocument } from '../types/document.types'

const STORAGE_KEY = 'nex.editorDocuments.v1'

type DocumentMap = Record<string, EditorDocument>

const documentKey = (workspaceId: string, memberId: string, documentId: string) =>
  `${workspaceId}:${memberId}:${documentId}`

export const documentStorageService = {
  get(workspaceId: string, memberId: string, documentId: string, memberName: string): EditorDocument {
    const records = localStorageService.get<DocumentMap>(STORAGE_KEY, {})
    return records[documentKey(workspaceId, memberId, documentId)] ??
      createInitialDocument(workspaceId, memberId, memberName, documentId)
  },
  save(document: EditorDocument): void {
    const records = localStorageService.get<DocumentMap>(STORAGE_KEY, {})
    records[documentKey(document.workspaceId, document.memberId, document.id)] = document
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  },
  toggleSaved(document: EditorDocument): EditorDocument {
    const updated = { ...document, savedItem: !document.savedItem, updatedAt: new Date().toISOString() }
    this.save(updated)
    return updated
  },
}
