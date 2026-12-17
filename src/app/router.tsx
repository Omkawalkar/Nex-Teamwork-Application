import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './layouts/AdminLayout'
import { WorkspacesPage } from '../features/workspaces/pages/WorkspacesPage'
import { WorkspaceLayout } from './layouts/WorkspaceLayout'
const DocumentEditorPage = lazy(() => import('../features/document-editor/pages/DocumentEditorPage').then((module) => ({ default: module.DocumentEditorPage })))

function Placeholder({ title }: { title: string }) {
  return <div className="placeholder-page"><h1>{title}</h1><p>This section is ready for future implementation.</p></div>
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Navigate to="/workspaces" replace />} />
        <Route path="/dashboard" element={<Placeholder title="Dashboard" />} />
        <Route path="/workspaces" element={<WorkspacesPage />} />
        <Route path="/favorites" element={<Placeholder title="Favorites" />} />
        <Route path="/recent-activity" element={<Placeholder title="Recent Activity" />} />
        <Route path="/devices" element={<Placeholder title="Devices" />} />
        <Route path="/security" element={<Placeholder title="Security" />} />
        <Route path="/settings" element={<Placeholder title="Settings" />} />
        <Route path="/profile" element={<Placeholder title="Profile" />} />
      </Route>
      <Route path="/workspaces/:workspaceId" element={<WorkspaceLayout />} />
      <Route path="/workspaces/:workspaceId/members/:memberId/documents/:documentId" element={<Suspense fallback={<div className="editor-not-found">Loading document editor…</div>}><DocumentEditorPage /></Suspense>} />
      <Route path="*" element={<Navigate to="/workspaces" replace />} />
    </Routes>
  )
}
