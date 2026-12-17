import type { RibbonTab } from '../types/document.types'

const tabs: RibbonTab[] = ['Home', 'Insert', 'Layout', 'References', 'Review', 'View']

interface Props { active: RibbonTab; onChange: (tab: RibbonTab) => void }

export function DocumentTabs({ active, onChange }: Props) {
  return <div className="document-tabs" role="tablist" aria-label="Document editing tabs">{tabs.map((tab) => <button key={tab} type="button" role="tab" aria-selected={active === tab} className={active === tab ? 'active' : ''} onClick={() => onChange(tab)}>{tab}</button>)}</div>
}
