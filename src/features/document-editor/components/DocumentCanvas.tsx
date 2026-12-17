import type { Editor } from '@tiptap/react'
import { EditorContent } from '@tiptap/react'
import type { PageLayout } from '../types/document.types'

interface Props {
  editor: Editor | null
  layout: PageLayout
  zoom: number
  ruler: boolean
  focusMode: boolean
}

export function DocumentCanvas({ editor, layout, zoom, ruler, focusMode }: Props) {
  return <div className={`document-canvas ${focusMode ? 'focus-mode' : ''}`}>
    {ruler && <div className="document-ruler" aria-label="Document ruler"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span></div>}
    <div className="document-page-viewport">
      <article
        id="document-canvas"
        className={`document-page page-${layout.size.toLowerCase()} ${layout.orientation.toLowerCase()} margin-${layout.margins.toLowerCase()} spacing-${layout.spacing.toLowerCase()}`}
        style={{ zoom: zoom / 100 }}
      >
        <EditorContent editor={editor} />
      </article>
    </div>
  </div>
}
