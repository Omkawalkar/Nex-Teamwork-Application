import type { EditorDocument } from '../types/document.types'

export const initialEditorContent = (authorName: string) => ({
  type: 'doc',
  content: [
    { type: 'heading', attrs: { level: 1 }, content: [{ type: 'text', text: `${authorName} workspace` }] },
    { type: 'paragraph', content: [{ type: 'text', text: 'Use this page to draft and organize team documents.' }] },
    { type: 'paragraph' },
  ],
})

export function createInitialDocument(workspaceId: string, memberId: string, memberName: string, documentId = 'team-document'): EditorDocument {
  return {
    id: documentId,
    workspaceId,
    memberId,
    title: 'Team document',
    authorId: memberId,
    content: initialEditorContent(memberName),
    savedItem: false,
    updatedAt: new Date().toISOString(),
  }
}
