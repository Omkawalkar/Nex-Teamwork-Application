import type { PageLayout } from '../../types/document.types'

interface Props { layout: PageLayout; onChange: (layout: PageLayout) => void }

export function LayoutRibbon({ layout, onChange }: Props) {
  const update = <K extends keyof PageLayout>(key: K, value: PageLayout[K]) => onChange({ ...layout, [key]: value })
  return <div className="layout-ribbon">
    <label>Page size<select value={layout.size} onChange={(event) => update('size', event.target.value as PageLayout['size'])}><option>A4</option><option>Letter</option><option>Legal</option></select></label>
    <label>Orientation<select value={layout.orientation} onChange={(event) => update('orientation', event.target.value as PageLayout['orientation'])}><option>Portrait</option><option>Landscape</option></select></label>
    <label>Margins<select value={layout.margins} onChange={(event) => update('margins', event.target.value as PageLayout['margins'])}><option>Normal</option><option>Narrow</option><option>Moderate</option><option>Wide</option></select></label>
    <label>Paragraph spacing<select value={layout.spacing} onChange={(event) => update('spacing', event.target.value as PageLayout['spacing'])}><option>Compact</option><option>Normal</option><option>Relaxed</option></select></label>
  </div>
}
