import type { Editor } from '@tiptap/react'
import type { OutlineHeading } from '../../hooks/useDocumentOutline'
import { BookOpenText, Footprints, ListTree, Quote, ScrollText } from 'lucide-react'

interface Props { editor: Editor | null; headings: OutlineHeading[] }

export function ReferencesRibbon({ editor, headings }: Props) {
  const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character)
  const insert = (label: string, text: string) => editor?.chain().focus().insertContent(`<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(text)}</p>`).run()
  const insertContents = () => {
    const list = headings.length ? headings.map((heading) => `<li>${escapeHtml(heading.text)}</li>`).join('') : '<li>No headings yet</li>'
    editor?.chain().focus().insertContent(`<h2>Table of contents</h2><ul>${list}</ul>`).run()
  }
  return <div className="insert-ribbon reference-ribbon">
    <div className="insert-ribbon-group"><button type="button" onClick={insertContents}><ListTree /><span>Table of contents</span></button><span>Contents</span></div>
    <div className="insert-ribbon-group"><button type="button" onClick={() => insert('Footnote', 'Add footnote text here.')}><Footprints /><span>Footnote</span></button><span>Footnote</span></div>
    <div className="insert-ribbon-group"><button type="button" onClick={() => insert('Endnote', 'Add endnote text here.')}><ScrollText /><span>Endnote</span></button><span>Endnote</span></div>
    <div className="insert-ribbon-group"><button type="button" onClick={() => insert('Citation', '[Citation details]')}><Quote /><span>Citation</span></button><span>Citation</span></div>
    <div className="insert-ribbon-group"><button type="button" onClick={() => insert('Bibliography', '[Add source references here]')}><BookOpenText /><span>Bibliography</span></button><span>Bibliography</span></div>
    <span className="ribbon-support-note">Citation management is a frontend placeholder</span>
  </div>
}
