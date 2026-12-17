import { Focus, PanelLeft, Ruler, ZoomIn, ZoomOut } from 'lucide-react'

interface Props {
  zoom: number
  onZoomChange: (zoom: number) => void
  onFocusMode: () => void
  focusMode: boolean
  ruler: boolean
  onRulerChange: (value: boolean) => void
  outlineVisible: boolean
  onOutlineChange: (value: boolean) => void
}

export function ViewRibbon({ zoom, onZoomChange, onFocusMode, focusMode, ruler, onRulerChange, outlineVisible, onOutlineChange }: Props) {
  return <div className="view-ribbon">
    <div className="view-control-group"><button type="button" onClick={() => onZoomChange(Math.max(60, zoom - 10))}><ZoomOut /><span>Zoom out</span></button><strong>{zoom}%</strong><button type="button" onClick={() => onZoomChange(Math.min(150, zoom + 10))}><ZoomIn /><span>Zoom in</span></button><button type="button" onClick={() => onZoomChange(100)}>100%</button><button type="button" onClick={() => onZoomChange(85)}>Page width</button></div>
    <button type="button" className={focusMode ? 'selected' : ''} onClick={onFocusMode}><Focus /><span>Focus mode</span></button>
    <button type="button" className={ruler ? 'selected' : ''} onClick={() => onRulerChange(!ruler)}><Ruler /><span>{ruler ? 'Hide ruler' : 'Show ruler'}</span></button>
    <button type="button" className={outlineVisible ? 'selected' : ''} onClick={() => onOutlineChange(!outlineVisible)}><PanelLeft /><span>{outlineVisible ? 'Hide outline' : 'Show outline'}</span></button>
  </div>
}
