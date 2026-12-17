import type { JSONContent } from '@tiptap/core'

export interface EditorDocument {
  id: string
  workspaceId: string
  memberId: string
  title: string
  authorId: string
  content: JSONContent
  savedItem: boolean
  updatedAt: string
}

export interface DocumentComment {
  id: string
  quote: string
  text: string
  createdAt: string
}

export type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'failed'
export type RibbonTab = 'Home' | 'Insert' | 'Layout' | 'References' | 'Review' | 'View'

export interface PageLayout {
  size: 'A4' | 'Letter' | 'Legal'
  orientation: 'Portrait' | 'Landscape'
  margins: 'Normal' | 'Narrow' | 'Moderate' | 'Wide'
  spacing: 'Compact' | 'Normal' | 'Relaxed'
}
