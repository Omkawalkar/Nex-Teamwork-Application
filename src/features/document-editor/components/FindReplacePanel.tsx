import { useEffect, useMemo, useState } from 'react'
import type { Editor } from '@tiptap/react'
import { ArrowDown, ArrowUp, Replace, X } from 'lucide-react'
import { documentSearchKey } from '../extensions/searchHighlight'

interface Props { editor: Editor; onClose: () => void }

function findMatches(editor: Editor, query: string) {
  if (!query) return []
  const matches: Array<{ from: number; to: number }> = []
  const needle = query.toLocaleLowerCase()
  editor.state.doc.descendants((node, position) => {
    if (!node.isText || !node.text) return
    const text = node.text.toLocaleLowerCase()
    let index = text.indexOf(needle)
    while (index >= 0) {
      matches.push({ from: position + index, to: position + index + needle.length })
      index = text.indexOf(needle, index + needle.length)
    }
  })
  return matches
}

export function FindReplacePanel({ editor, onClose }: Props) {
  const [query, setQuery] = useState('')
  const [replaceText, setReplaceText] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const matches = useMemo(() => findMatches(editor, query), [editor, query, editor.state.doc])

  useEffect(() => {
    editor.view.dispatch(editor.state.tr.setMeta(documentSearchKey, query))
    setActiveIndex(0)
  }, [editor, query])

  const goToMatch = (index: number) => {
    if (!matches.length) return
    const nextIndex = (index + matches.length) % matches.length
    setActiveIndex(nextIndex)
    const match = matches[nextIndex]
    editor.chain().focus().setTextSelection({ from: match.from, to: match.to }).run()
  }

  const replaceCurrent = () => {
    const match = matches[activeIndex]
    if (!match) return
    editor.chain().focus().insertContentAt({ from: match.from, to: match.to }, replaceText).run()
  }

  const replaceAll = () => {
    for (const match of [...matches].reverse()) editor.commands.insertContentAt({ from: match.from, to: match.to }, replaceText)
  }

  return <section className="find-replace-panel" aria-label="Find and replace">
    <div className="find-replace-inputs">
      <label><span>Find</span><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find in document" /></label>
      <label><span>Replace</span><input value={replaceText} onChange={(event) => setReplaceText(event.target.value)} placeholder="Replace with" /></label>
    </div>
    <span className="find-result-count">{matches.length ? `${activeIndex + 1} of ${matches.length}` : 'No matches'}</span>
    <button type="button" className="find-control" aria-label="Previous match" disabled={!matches.length} onClick={() => goToMatch(activeIndex - 1)}><ArrowUp size={15} /></button>
    <button type="button" className="find-control" aria-label="Next match" disabled={!matches.length} onClick={() => goToMatch(activeIndex + 1)}><ArrowDown size={15} /></button>
    <button type="button" className="find-replace-button" disabled={!matches.length} onClick={replaceCurrent}><Replace size={14} />Replace</button>
    <button type="button" className="find-replace-button" disabled={!matches.length} onClick={replaceAll}>Replace all</button>
    <button type="button" className="find-control" aria-label="Close find and replace" onClick={onClose}><X size={15} /></button>
  </section>
}
