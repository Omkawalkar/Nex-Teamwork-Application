import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Extension } from '@tiptap/core'
import { useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import { TextStyle } from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import TextAlign from '@tiptap/extension-text-align'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import { Table } from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableHeader from '@tiptap/extension-table-header'
import TableCell from '@tiptap/extension-table-cell'
import Placeholder from '@tiptap/extension-placeholder'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import { toast } from 'sonner'
import { useDocument } from '../hooks/useDocument'
import { useDocumentAutoSave } from '../hooks/useDocumentAutoSave'
import { getDocumentOutline } from '../hooks/useDocumentOutline'
import { getDocumentCounts } from '../hooks/useWordCount'
import { documentService } from '../services/documentService'
import { LineHeight } from '../extensions/lineHeight'
import { Indentation } from '../extensions/indentation'
import { SearchHighlight } from '../extensions/searchHighlight'
import type { DocumentComment, EditorDocument, PageLayout, RibbonTab } from '../types/document.types'
import type { JSONContent } from '@tiptap/core'
import { DocumentHeader } from '../components/DocumentHeader'
import { DocumentSidebar } from '../components/DocumentSidebar'
import { DocumentTabs } from '../components/DocumentTabs'
import { DocumentRibbon } from '../components/DocumentRibbon'
import { DocumentCanvas } from '../components/DocumentCanvas'
import { FindReplacePanel } from '../components/FindReplacePanel'
import { InsertLinkModal } from '../components/modals/InsertLinkModal'

const FontFamily = Extension.create({
  name: 'fontFamily',
  addGlobalAttributes() {
    return [{ types: ['textStyle'], attributes: {
      fontFamily: { default: null, parseHTML: (element) => element.style.fontFamily || null, renderHTML: (attributes) => attributes.fontFamily ? { style: `font-family: ${attributes.fontFamily}` } : {} },
    } }]
  },
})

const FontSize = Extension.create({
  name: 'fontSize',
  addGlobalAttributes() {
    return [{ types: ['textStyle'], attributes: {
      fontSize: { default: null, parseHTML: (element) => element.style.fontSize || null, renderHTML: (attributes) => attributes.fontSize ? { style: `font-size: ${attributes.fontSize}` } : {} },
    } }]
  },
})

export function DocumentEditorPage() {
  const { member, document } = useDocument()

  if (!member || !document) return <div className="editor-not-found"><h1>Document unavailable</h1><p>This member or document could not be found.</p><a href="/workspaces">Return to workspaces</a></div>

  return <DocumentEditor key={`${document.workspaceId}:${document.memberId}:${document.id}`} member={member} initialDocument={document} />
}

function DocumentEditor({ member, initialDocument }: { member: NonNullable<ReturnType<typeof useDocument>['member']>; initialDocument: EditorDocument }) {
  const [document, setDocument] = useState(initialDocument)
  const [trackedChanges, setTrackedChanges] = useState<Array<{ kind: 'insert' | 'delete' | 'replace'; text: string; before: JSONContent }>>([])
  const [activeTab, setActiveTab] = useState<RibbonTab>('Home')
  const [layout, setLayout] = useState<PageLayout>({ size: 'A4', orientation: 'Portrait', margins: 'Normal', spacing: 'Normal' })
  const [zoom, setZoom] = useState(100)
  const [focusMode, setFocusMode] = useState(false)
  const [ruler, setRuler] = useState(false)
  const [outlineVisible, setOutlineVisible] = useState(true)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => window.innerWidth <= 720)
  const [activeHeading, setActiveHeading] = useState('')
  const [findOpen, setFindOpen] = useState(false)
  const [linkOpen, setLinkOpen] = useState(false)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState<DocumentComment[]>([])
  const [selectedQuote, setSelectedQuote] = useState('')
  const [tracking, setTracking] = useState(false)
  const [editorTick, setEditorTick] = useState(0)
  const trackingRef = useRef(false)
  const previousText = useRef('')
  const previousContent = useRef<JSONContent>(initialDocument.content)
  const autoSave = useDocumentAutoSave(document)

  const extensions = useMemo(() => [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      link: false,
      underline: false,
    }),
    Underline,
    TextStyle,
    Color,
    FontFamily,
    FontSize,
    Highlight.configure({ multicolor: true }),
    TextAlign.configure({ types: ['heading', 'paragraph'] }),
    Link.configure({ openOnClick: false, autolink: true, HTMLAttributes: { rel: 'noopener noreferrer', target: '_blank' } }),
    Image.configure({ allowBase64: true, inline: false }),
    Table.configure({ resizable: true }),
    TableRow,
    TableHeader,
    TableCell,
    Placeholder.configure({ placeholder: 'Start writing your document...' }),
    Subscript,
    Superscript,
    TaskList,
    TaskItem.configure({ nested: true }),
    LineHeight,
    Indentation,
    SearchHighlight,
  ], [])

  const editor = useEditor({
    extensions,
    content: document.content,
    editorProps: { attributes: { class: 'tiptap-document', spellcheck: 'true', 'aria-label': 'Document content' } },
    onUpdate: ({ editor: currentEditor }) => {
      const currentText = currentEditor.getText()
      const currentContent = currentEditor.getJSON()
      if (trackingRef.current && currentText !== previousText.current) {
        let prefix = 0
        while (prefix < previousText.current.length && prefix < currentText.length && previousText.current[prefix] === currentText[prefix]) prefix += 1
        let oldEnd = previousText.current.length
        let newEnd = currentText.length
        while (oldEnd > prefix && newEnd > prefix && previousText.current[oldEnd - 1] === currentText[newEnd - 1]) { oldEnd -= 1; newEnd -= 1 }
        const removed = previousText.current.slice(prefix, oldEnd)
        const inserted = currentText.slice(prefix, newEnd)
        setTrackedChanges((changes) => [...changes.slice(-19), {
          kind: removed && inserted ? 'replace' : removed ? 'delete' : 'insert',
          text: inserted || removed,
          before: previousContent.current,
        }])
      }
      previousText.current = currentText
      previousContent.current = currentContent
      setDocument((current) => ({ ...current, content: currentContent }))
    },
    onSelectionUpdate: () => setEditorTick((tick) => tick + 1),
  }, [document.workspaceId, document.memberId, document.id])

  const headings = getDocumentOutline(editor)
  const counts = getDocumentCounts(editor)
  void editorTick

  useEffect(() => {
    trackingRef.current = tracking
    if (editor?.isInitialized) {
      previousText.current = editor.getText()
      previousContent.current = editor.getJSON()
    }
  }, [tracking, editor])

  const save = () => {
    if (autoSave.saveNow()) toast.success('Document saved in this browser')
    else toast.error('Unable to save the document')
  }

  const toggleSavedItem = () => {
    try {
      const updated = documentService.toggleSavedItem(document)
      setDocument(updated)
      toast.success(updated.savedItem ? 'Document added to saved items' : 'Removed from saved items')
    } catch (error) {
      console.error('Unable to update saved item', error)
      toast.error('Unable to update saved item')
    }
  }

  const exportPdf = async () => {
    if (!editor) return
    try {
      const { exportDocumentPdf } = await import('../services/pdfExportService')
      exportDocumentPdf(document, member, editor.getHTML())
      toast.success('PDF downloaded')
    } catch (error) {
      console.error('PDF export failed', error)
      toast.error('Could not export this document')
    }
  }

  const openComments = () => {
    const selection = editor?.state.doc.textBetween(editor.state.selection.from, editor.state.selection.to, ' ') ?? ''
    setSelectedQuote(selection)
    setCommentsOpen(true)
  }

  const addComment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = commentText.trim()
    if (!text) return
    setComments((current) => [...current, { id: `comment-${Date.now()}`, quote: selectedQuote, text, createdAt: new Date().toISOString() }])
    setCommentText('')
    toast.success('Comment added')
  }

  const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character] ?? character)

  const insertLink = (text: string, url: string) => {
    if (!editor) return
    if (editor.state.selection.empty) editor.chain().focus().insertContent(`<a href="${escapeHtml(url)}">${escapeHtml(text)}</a>`).run()
    else editor.chain().focus().setLink({ href: url }).run()
  }

  const acceptChanges = useCallback(() => {
    setTracking(false)
    setTrackedChanges([])
    toast.success('Tracked changes accepted in this browser')
  }, [])

  const rejectChanges = useCallback(() => {
    const change = trackedChanges[trackedChanges.length - 1]
    if (!editor || !change) {
      setTracking(false)
      return
    }
    editor.commands.setContent(change.before, { emitUpdate: false })
    previousText.current = editor.getText()
    previousContent.current = editor.getJSON()
    setDocument((current) => ({ ...current, content: change.before }))
    setTrackedChanges((changes) => changes.slice(0, -1))
    setTracking(false)
    toast.success(`Rejected latest ${change.kind} change`)
  }, [editor, trackedChanges])

  return <div className={`document-editor-app ${focusMode ? 'editor-focus-mode' : ''}`}>
    <DocumentHeader
      member={member}
      document={document}
      status={autoSave.status}
      onUndo={() => editor?.chain().focus().undo().run()}
      onRedo={() => editor?.chain().focus().redo().run()}
      onSave={save}
      onToggleSaved={toggleSavedItem}
      onExport={exportPdf}
    />
    {focusMode && <button type="button" className="focus-mode-exit" onClick={() => setFocusMode(false)}>Exit focus mode</button>}
    <div className={`document-editor-body ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <DocumentSidebar workspaceId={document.workspaceId} headings={headings} editor={editor} activeHeading={activeHeading} onActiveHeading={setActiveHeading} collapsed={sidebarCollapsed} onCollapsedChange={setSidebarCollapsed} outlineVisible={outlineVisible} />
      <main className="document-editor-main">
        <DocumentTabs active={activeTab} onChange={setActiveTab} />
        <DocumentRibbon
          activeTab={activeTab}
          editor={editor}
          layout={layout}
          onLayoutChange={setLayout}
          counts={counts}
          onFind={() => setFindOpen(true)}
          onComments={openComments}
          onTrackChanges={() => setTracking((current) => !current)}
          onAcceptChanges={acceptChanges}
          onRejectChanges={rejectChanges}
          tracking={tracking}
          trackedChangeCount={trackedChanges.length}
          zoom={zoom}
          onZoomChange={setZoom}
          onFocusMode={() => setFocusMode((current) => !current)}
          focusMode={focusMode}
          ruler={ruler}
          onRulerChange={setRuler}
          outlineVisible={outlineVisible}
          onOutlineChange={setOutlineVisible}
          headings={headings}
          onInsertLink={() => setLinkOpen(true)}
        />
        <div className="document-editor-canvas-area">
          {findOpen && editor && <FindReplacePanel editor={editor} onClose={() => setFindOpen(false)} />}
          <DocumentCanvas editor={editor} layout={layout} zoom={zoom} ruler={ruler} focusMode={focusMode} />
          {commentsOpen && <aside className="document-comments-panel">
            <header><strong>Comments</strong><button type="button" aria-label="Close comments" onClick={() => setCommentsOpen(false)}>×</button></header>
            <form onSubmit={addComment}>
              {selectedQuote && <blockquote>{selectedQuote}</blockquote>}
              <textarea value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="Add a comment..." rows={3} />
              <button type="submit" className="primary-button">Add comment</button>
            </form>
            {comments.map((comment) => <article key={comment.id}><strong>{member.name}</strong>{comment.quote && <blockquote>{comment.quote}</blockquote>}<p>{comment.text}</p></article>)}
          </aside>}
        </div>
      </main>
    </div>
    <InsertLinkModal open={linkOpen} onOpenChange={setLinkOpen} onInsert={insertLink} />
  </div>
}
