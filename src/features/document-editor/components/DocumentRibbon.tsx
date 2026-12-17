import type { Editor } from '@tiptap/react'
import type { PageLayout, RibbonTab } from '../types/document.types'
import type { OutlineHeading } from '../hooks/useDocumentOutline'
import { HomeRibbon } from './ribbon/HomeRibbon'
import { InsertRibbon } from './ribbon/InsertRibbon'
import { LayoutRibbon } from './ribbon/LayoutRibbon'
import { ReferencesRibbon } from './ribbon/ReferencesRibbon'
import { ReviewRibbon } from './ribbon/ReviewRibbon'
import { ViewRibbon } from './ribbon/ViewRibbon'

interface Counts { words: number; characters: number; paragraphs: number }
interface Props {
  activeTab: RibbonTab
  editor: Editor | null
  layout: PageLayout
  onLayoutChange: (layout: PageLayout) => void
  counts: Counts
  onFind: () => void
  onComments: () => void
  onTrackChanges: () => void
  onAcceptChanges: () => void
  onRejectChanges: () => void
  tracking: boolean
  trackedChangeCount: number
  zoom: number
  onZoomChange: (zoom: number) => void
  onFocusMode: () => void
  focusMode: boolean
  ruler: boolean
  onRulerChange: (value: boolean) => void
  outlineVisible: boolean
  onOutlineChange: (value: boolean) => void
  headings: OutlineHeading[]
  onInsertLink: () => void
}

export function DocumentRibbon(props: Props) {
  return <div className="document-ribbon">
    {props.activeTab === 'Home' && <HomeRibbon editor={props.editor} onFind={props.onFind} />}
    {props.activeTab === 'Insert' && <InsertRibbon editor={props.editor} onInsertLink={props.onInsertLink} />}
    {props.activeTab === 'Layout' && <LayoutRibbon layout={props.layout} onChange={props.onLayoutChange} />}
    {props.activeTab === 'References' && <ReferencesRibbon editor={props.editor} headings={props.headings} />}
    {props.activeTab === 'Review' && <ReviewRibbon editor={props.editor} counts={props.counts} tracking={props.tracking} trackedChangeCount={props.trackedChangeCount} onComments={props.onComments} onTrackChanges={props.onTrackChanges} onAcceptChanges={props.onAcceptChanges} onRejectChanges={props.onRejectChanges} />}
    {props.activeTab === 'View' && <ViewRibbon zoom={props.zoom} onZoomChange={props.onZoomChange} onFocusMode={props.onFocusMode} focusMode={props.focusMode} ruler={props.ruler} onRulerChange={props.onRulerChange} outlineVisible={props.outlineVisible} onOutlineChange={props.onOutlineChange} />}
  </div>
}
