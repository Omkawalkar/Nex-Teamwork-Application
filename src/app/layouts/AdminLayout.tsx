import { Outlet } from 'react-router-dom'
import { TopNavigation } from '../../components/navigation/TopNavigation'

export function AdminLayout() {
  return (
    <div className="app-shell">
      <TopNavigation />
      <main className="main-content"><Outlet /></main>
    </div>
  )
}
