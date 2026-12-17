import { useState } from 'react'
import type { ReactNode } from 'react'
import { toast } from 'sonner'
import type { Editor } from '@tiptap/react'
import { AlignCenter, AlignJustify, AlignLeft, AlignRight, Bold, CaseSensitive, Clipboard, ClipboardPaste, Copy, Highlighter, IndentDecrease, IndentIncrease, Italic, List, ListOrdered, Paintbrush, Redo2, Search, Strikethrough, Subscript, Superscript, Underline, Undo2, Scissors, BetweenHorizontalStart } from 'lucide-react'

interface Props { editor: Editor | null; onFind: () => void }

function ToolButton({ label, title, active, onClick, children }: { label?: string; title: string; active?: boolean; onClick: () => void; children: ReactNode }) {
  return <button type="button" className={`ribbon-tool ${active ? 'active' : ''}`} title={title} aria-label={title} aria-pressed={active} onMouseDown={(event) => event.preventDefault()} onClick={onClick}>{children}{label && <small>{label}</small>}</button>
}

export function HomeRibbon({ editor, onFind }: Props) {
  const [format, setFormat] = useState<{ bold: boolean; italic: boolean; underline: boolean; color: string | null; fontFamily: string | null; fontSize: string | null } | null>(null)
  if (!editor) return null

  const run = (action: () => void) => action()
  const textStyle = editor.isActive('heading', { level: 1 }) ? 'Heading 1' :
    editor.isActive('heading', { level: 2 }) ? 'Heading 2' :
      editor.isActive('heading', { level: 3 }) ? 'Heading 3' : 'Paragraph'
  const changeCase = () => {
    const { from, to } = editor.state.selection
    const selected = editor.state.doc.textBetween(from, to, ' ')
    if (selected) editor.chain().focus().insertContentAt({ from, to }, selected.toLocaleUpperCase()).run()
  }
  const copyText = async (cut: boolean) => {
    const { from, to } = editor.state.selection
    const selection = editor.state.doc.textBetween(from, to, '\n')
    if (!selection) return
    try {
      await navigator.clipboard.writeText(selection)
      if (cut) editor.chain().focus().deleteSelection().run()
    } catch (error) {
      console.error('Clipboard access failed', error)
      toast.error('Clipboard access is unavailable in this browser context')
    }
  }
  const pasteText = async () => {
    try {
      const text = await navigator.clipboard.readText()
      if (text) editor.chain().focus().insertContent(text).run()
    } catch (error) {
      console.error('Clipboard paste failed', error)
      toast.error('Could not read text from the clipboard')
    }
  }
  const paintFormat = () => {
    if (!format) {
      setFormat({
        bold: editor.isActive('bold'),
        italic: editor.isActive('italic'),
        underline: editor.isActive('underline'),
        color: editor.getAttributes('textStyle').color ?? null,
        fontFamily: editor.getAttributes('textStyle').fontFamily ?? null,
        fontSize: editor.getAttributes('textStyle').fontSize ?? null,
      })
      return
    }
    const chain = editor.chain().focus()
    if (format.bold) chain.setBold()
    if (format.italic) chain.setItalic()
    if (format.underline) chain.setUnderline()
    if (format.color || format.fontFamily || format.fontSize) chain.setMark('textStyle', {
      ...(format.color ? { color: format.color } : {}),
      ...(format.fontFamily ? { fontFamily: format.fontFamily } : {}),
      ...(format.fontSize ? { fontSize: format.fontSize } : {}),
    })
    chain.run()
    setFormat(null)
  }

  return <div className="home-ribbon">
    <div className="ribbon-group">
      <div className="ribbon-group-tools">
        <ToolButton title="Undo" label="Undo" onClick={() => run(() => editor.chain().focus().undo().run())}><Undo2 /></ToolButton>
        <ToolButton title="Redo" label="Redo" onClick={() => run(() => editor.chain().focus().redo().run())}><Redo2 /></ToolButton>
      </div><span className="ribbon-group-label">History</span>
    </div>
    <div className="ribbon-group">
      <div className="ribbon-group-tools">
        <ToolButton title="Cut" label="Cut" onClick={() => void copyText(true)}><Scissors /></ToolButton>
        <ToolButton title="Copy" label="Copy" onClick={() => void copyText(false)}><Copy /></ToolButton>
        <ToolButton title="Paste" label="Paste" onClick={() => void pasteText()}><ClipboardPaste /></ToolButton>
        <ToolButton title={format ? 'Apply copied format' : 'Copy formatting'} label="Format" active={Boolean(format)} onClick={paintFormat}><Paintbrush /></ToolButton>
      </div><span className="ribbon-group-label">Clipboard</span>
    </div>
    <div className="ribbon-group">
      <div className="ribbon-group-tools font-tools">
        <ToolButton title="Bold" active={editor.isActive('bold')} onClick={() => editor.chain().focus().toggleBold().run()}><Bold /></ToolButton>
        <ToolButton title="Italic" active={editor.isActive('italic')} onClick={() => editor.chain().focus().toggleItalic().run()}><Italic /></ToolButton>
        <ToolButton title="Underline" active={editor.isActive('underline')} onClick={() => editor.chain().focus().toggleUnderline().run()}><Underline /></ToolButton>
        <ToolButton title="Strikethrough" active={editor.isActive('strike')} onClick={() => editor.chain().focus().toggleStrike().run()}><Strikethrough /></ToolButton>
        <ToolButton title="Subscript" active={editor.isActive('subscript')} onClick={() => editor.chain().focus().toggleSubscript().run()}><Subscript /></ToolButton>
        <ToolButton title="Superscript" active={editor.isActive('superscript')} onClick={() => editor.chain().focus().toggleSuperscript().run()}><Superscript /></ToolButton>
        <ToolButton title="Highlight" active={editor.isActive('highlight')} onClick={() => editor.chain().focus().toggleHighlight().run()}><Highlighter /></ToolButton>
        <label className="ribbon-color-control" title="Text color"><span className="color-a">A</span><input aria-label="Text color" type="color" onChange={(event) => editor.chain().focus().setColor(event.target.value).run()} /></label>
        <ToolButton title="Change case to uppercase" onClick={changeCase}><CaseSensitive /></ToolButton>
      </div><span className="ribbon-group-label">Font</span>
    </div>
    <div className="ribbon-group">
      <div className="ribbon-group-tools">
        <ToolButton title="Align left" active={editor.isActive({ textAlign: 'left' })} onClick={() => editor.chain().focus().setTextAlign('left').run()}><AlignLeft /></ToolButton>
        <ToolButton title="Align center" active={editor.isActive({ textAlign: 'center' })} onClick={() => editor.chain().focus().setTextAlign('center').run()}><AlignCenter /></ToolButton>
        <ToolButton title="Align right" active={editor.isActive({ textAlign: 'right' })} onClick={() => editor.chain().focus().setTextAlign('right').run()}><AlignRight /></ToolButton>
        <ToolButton title="Justify" active={editor.isActive({ textAlign: 'justify' })} onClick={() => editor.chain().focus().setTextAlign('justify').run()}><AlignJustify /></ToolButton>
        <ToolButton title="Bulleted list" active={editor.isActive('bulletList')} onClick={() => editor.chain().focus().toggleBulletList().run()}><List /></ToolButton>
        <ToolButton title="Numbered list" active={editor.isActive('orderedList')} onClick={() => editor.chain().focus().toggleOrderedList().run()}><ListOrdered /></ToolButton>
        <ToolButton title="Increase indent" onClick={() => {
          if (editor.isActive('listItem')) editor.chain().focus().sinkListItem('listItem').run()
          else editor.chain().focus().updateAttributes('paragraph', { indentLevel: Math.min(5, Number(editor.getAttributes('paragraph').indentLevel ?? 0) + 1) }).run()
        }}><IndentIncrease /></ToolButton>
        <ToolButton title="Decrease indent" onClick={() => {
          if (editor.isActive('listItem')) editor.chain().focus().liftListItem('listItem').run()
          else editor.chain().focus().updateAttributes('paragraph', { indentLevel: Math.max(0, Number(editor.getAttributes('paragraph').indentLevel ?? 0) - 1) }).run()
        }}><IndentDecrease /></ToolButton>
        <ToolButton title="Increase line spacing" onClick={() => {
          const current = editor.getAttributes('paragraph').lineHeight ?? '1.5'
          const next = current === '1.5' ? '1.8' : '1.5'
          editor.chain().focus().updateAttributes('paragraph', { lineHeight: next }).run()
        }}><BetweenHorizontalStart /></ToolButton>
      </div><span className="ribbon-group-label">Paragraph</span>
    </div>
    <div className="ribbon-group">
      <div className="ribbon-group-tools">
        <ToolButton title="Find and replace" label="Find" onClick={onFind}><Search /></ToolButton>
        <ToolButton title="Replace" label="Replace" onClick={onFind}><CaseSensitive /></ToolButton>
        <ToolButton title="Select all" label="Select all" onClick={() => editor.chain().focus().selectAll().run()}><Clipboard /></ToolButton>
      </div><span className="ribbon-group-label">Editing</span>
    </div>
    <div className="ribbon-group typography-group style-selector-group">
      <label className="ribbon-select-wrap"><select aria-label="Text style" value={textStyle} onChange={(event) => {
        const value = event.target.value
        if (value === 'Paragraph') editor.chain().focus().setParagraph().run()
        else editor.chain().focus().setHeading({ level: Number(value.slice(-1)) as 1 | 2 | 3 }).run()
      }}><option>Paragraph</option><option>Heading 1</option><option>Heading 2</option><option>Heading 3</option></select></label>
      <span className="ribbon-group-label">Styles</span>
    </div>
    <div className="ribbon-group typography-group">
      <label className="ribbon-select-wrap"><select aria-label="Font family" defaultValue="Georgia" onChange={(event) => editor.chain().focus().setMark('textStyle', { fontFamily: event.target.value }).run()}><option>Arial</option><option>Inter</option><option>Georgia</option><option>Times New Roman</option><option>Verdana</option><option>Courier New</option></select></label>
      <span className="ribbon-group-label">Font</span>
    </div>
    <div className="ribbon-group typography-group">
      <label className="ribbon-select-wrap size-select"><select aria-label="Font size" defaultValue="12" onChange={(event) => editor.chain().focus().setMark('textStyle', { fontSize: `${event.target.value}px` }).run()}>{[8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 72].map((size) => <option key={size}>{size}</option>)}</select></label>
      <span className="ribbon-group-label">Size</span>
    </div>
  </div>
}
