import type { Editor } from '@tiptap/react'

export interface OutlineHeading {
  text: string
  level: number
  position: number
  id: string
}

export function getDocumentOutline(editor: Editor | null): OutlineHeading[] {
  if (!editor?.isInitialized) return []
  const headings: OutlineHeading[] = []
  editor.state.doc.descendants((node, position) => {
    if (node.type.name === 'heading') {
      headings.push({
        text: node.textContent,
        level: Number(node.attrs.level),
        position,
        id: `${position}-${node.textContent}`,
      })
    }
  })
  return headings
}
