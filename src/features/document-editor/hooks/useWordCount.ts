import type { Editor } from '@tiptap/react'

export function getDocumentCounts(editor: Editor | null) {
  if (!editor?.isInitialized) return { words: 0, characters: 0, paragraphs: 0 }
  const text = editor.getText()
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  let paragraphs = 0
  editor.state.doc.descendants((node) => {
    if (node.type.name === 'paragraph') paragraphs += 1
  })
  return { words, characters: text.length, paragraphs }
}
