import { useRef, useState } from 'react'
import { toast } from 'sonner'
import type { Editor } from '@tiptap/react'
import { CalendarDays, ImagePlus, Link2, Minus, Pilcrow, Table2, Type } from 'lucide-react'

interface Props { editor: Editor | null; onInsertLink: () => void }

export function InsertRibbon({ editor, onInsertLink }: Props) {
  const imageInput = useRef<HTMLInputElement>(null)
  const [tablePicker, setTablePicker] = useState(false)
  const [charactersOpen, setCharactersOpen] = useState(false)
  if (!editor) return null

  const insertImage = (file?: File) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') editor.chain().focus().setImage({ src: reader.result, alt: file.name }).run()
    }
    reader.onerror = () => {
      console.error('Unable to read selected image')
      toast.error('Could not open this image file')
    }
    reader.readAsDataURL(file)
  }

  return <div className="insert-ribbon">
    <input ref={imageInput} className="visually-hidden" type="file" accept="image/*" onChange={(event) => insertImage(event.target.files?.[0])} />
    <div className="insert-ribbon-group"><button type="button" onClick={() => setTablePicker(!tablePicker)}><Table2 /><span>Table</span></button><span>Table</span>{tablePicker && <div className="table-size-picker">{Array.from({ length: 5 }, (_, row) => <div key={row}>{Array.from({ length: 5 }, (_, col) => <button key={col} aria-label={`Insert ${row + 1} by ${col + 1} table`} type="button" onClick={() => { editor.chain().focus().insertTable({ rows: row + 1, cols: col + 1, withHeaderRow: true }).run(); setTablePicker(false) }} />)}</div>)}</div>}</div>
    <div className="insert-ribbon-group"><button type="button" onClick={() => imageInput.current?.click()}><ImagePlus /><span>Image</span></button><span>Image</span></div>
    <div className="insert-ribbon-group"><button type="button" onClick={onInsertLink}><Link2 /><span>Link</span></button><span>Link</span></div>
    <div className="insert-ribbon-group"><button type="button" onClick={() => editor.chain().focus().setHorizontalRule().run()}><Minus /><span>Horizontal line</span></button><span>Line</span></div>
    <div className="insert-ribbon-group"><button type="button" onClick={() => editor.chain().focus().insertContent('<p class="editor-page-break"><span>Page break</span></p><p></p>').run()}><Pilcrow /><span>Page break</span></button><span>Page break</span></div>
    <div className="insert-ribbon-group"><button type="button" onClick={() => editor.chain().focus().insertContent(new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })).run()}><CalendarDays /><span>Date</span></button><span>Date</span></div>
    <div className="insert-ribbon-group character-insert-group"><button type="button" onClick={() => setCharactersOpen(!charactersOpen)}><Type /><span>Special character</span></button><span>Symbol</span>{charactersOpen && <div className="character-picker">{['©', '®', '™', '—', '–', '…', '✓', '§', '¶', '€', '£', '¥'].map((character) => <button key={character} type="button" onClick={() => { editor.chain().focus().insertContent(character).run(); setCharactersOpen(false) }}>{character}</button>)}</div>}</div>
  </div>
}
