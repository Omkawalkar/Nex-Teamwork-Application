import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { TopNavigation } from '../../components/navigation/TopNavigation'
import { ChatSidebar } from '../../features/chat/components/ChatSidebar'
import { TeamWorkspacePage } from '../../features/team-workspace/pages/TeamWorkspacePage'
import { useWorkspaceStore } from '../../features/workspaces/store/workspaceStore'

export function WorkspaceLayout() {
  const { workspaceId } = useParams()
  const workspaces = useWorkspaceStore((state) => state.workspaces)
  const workspace = workspaces.find((item) => item.id === workspaceId)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => window.innerWidth <= 760)

  if (!workspace) return <Navigate to="/workspaces" replace />

  return (
    <div className={`team-workspace-layout ${sidebarCollapsed ? 'chat-collapsed' : ''}`}>
      <TopNavigation sidebarCollapsed={sidebarCollapsed} onSidebarToggle={() => setSidebarCollapsed((collapsed) => !collapsed)} />
      <ChatSidebar workspaceName={workspace.name} collapsed={sidebarCollapsed} />
      <main className="team-workspace-main">
        <TeamWorkspacePage workspaceName={workspace.name} />
      </main>
      {!sidebarCollapsed && <button className="chat-mobile-backdrop" type="button" aria-label="Close chat sidebar" onClick={() => setSidebarCollapsed(true)} />}
    </div>
  )
}
