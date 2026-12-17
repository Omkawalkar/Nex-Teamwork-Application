import type { Editor } from '@tiptap/react'
import { ClipboardCheck, MessageSquarePlus, SpellCheck, ToggleLeft, ToggleRight, WholeWord } from 'lucide-react'

interface Props {
  editor: Editor | null
  counts: { words: number; characters: number; paragraphs: number }
  tracking: boolean
  trackedChangeCount: number
  onComments: () => void
  onTrackChanges: () => void
  onAcceptChanges: () => void
  onRejectChanges: () => void
}

export function ReviewRibbon({ editor, counts, tracking, trackedChangeCount, onComments, onTrackChanges, onAcceptChanges, onRejectChanges }: Props) {
  return <div className="review-ribbon">
    <div className="review-ribbon-group"><button type="button" onClick={() => { if (editor) editor.view.dom.spellcheck = !editor.view.dom.spellcheck }}><SpellCheck /><span>Spelling &amp; Grammar</span></button><small>Proofing uses your browser</small></div>
    <div className="review-ribbon-group"><button type="button" onClick={() => window.alert(`${counts.words} words · ${counts.characters} characters · ${counts.paragraphs} paragraphs`)}><WholeWord /><span>Word Count</span></button><small>{counts.words} words · {counts.characters} characters</small></div>
    <div className="review-ribbon-group"><button type="button" onClick={onComments}><MessageSquarePlus /><span>Comments</span></button><small>Review notes</small></div>
    <div className="review-ribbon-group"><button type="button" aria-pressed={tracking} onClick={onTrackChanges}>{tracking ? <ToggleRight /> : <ToggleLeft />}<span>Track Changes {tracking ? 'On' : 'Off'}</span></button><small>{tracking ? `${trackedChangeCount} pending changes` : 'Local review mode'}</small></div>
    <div className="review-ribbon-group"><button type="button" disabled={!tracking} onClick={onAcceptChanges}><ClipboardCheck /><span>Accept Changes</span></button><small>Keep tracked edits</small></div>
    <div className="review-ribbon-group"><button type="button" disabled={!tracking} onClick={onRejectChanges}><ClipboardCheck /><span>Reject Changes</span></button><small>Undo latest edit</small></div>
    <div className="review-ribbon-note">Spelling checks are provided by the browser. Advanced grammar and citation management are not enabled.</div>
  </div>
}
