import { useEffect, useState } from 'react'
import { Menu, Search, Bell, CircleHelp, ChevronDown, ChevronLeft, ChevronRight, User, Settings, LogOut, Check, Command } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import * as Dialog from '@radix-ui/react-dialog'
import { Link } from 'react-router-dom'
import { useWorkspaceStore } from '../../features/workspaces/store/workspaceStore'
import { NexBrand } from '../common/NexBrand'

interface Props {
  sidebarCollapsed?: boolean
  onSidebarToggle?: () => void
}

export function TopNavigation({ sidebarCollapsed, onSidebarToggle }: Props) {
  const setWorkspaceSearch = useWorkspaceStore((state) => state.setSearch)
  const workspaces = useWorkspaceStore((state) => state.workspaces)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [globalQuery, setGlobalQuery] = useState('')

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  return (
    <>
      <header className="top-navigation">
        <div className="nav-left">
          <button className="mobile-menu-button" type="button" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
          <NexBrand />
          {onSidebarToggle && <button className="sidebar-collapse-button" type="button" aria-label={sidebarCollapsed ? 'Expand collaboration sidebar' : 'Collapse collaboration sidebar'} onClick={onSidebarToggle}>{sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}</button>}
        </div>
        <label className="global-search" onClick={() => setSearchOpen(true)}>
          <Search size={17} />
          <input readOnly placeholder="Search projects, documents, tasks..." />
          <kbd>⌘ K</kbd>
        </label>
        <div className="nav-right">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="icon-button notification-button" type="button" aria-label="Notifications"><Bell size={19} /><span className="unread-dot" /></button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content className="dropdown-content notification-menu" align="end" sideOffset={10}>
                <div className="dropdown-heading">Notifications</div>
                <DropdownMenu.Item className="notification-item"><span className="notification-avatar">PT</span><span><strong>Product Team</strong><small>New project update</small></span></DropdownMenu.Item>
                <DropdownMenu.Item className="notification-item"><span className="notification-avatar blue">DT</span><span><strong>Design Team</strong><small>3 new comments</small></span></DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
          <button className="icon-button help-button" type="button" aria-label="Help" onClick={() => window.open('https://help.nex.local', '_blank')}><CircleHelp size={19} /></button>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="profile-button" type="button" aria-label="Open profile menu">
                <span className="profile-avatar">AM<span className="online-dot" /></span>
                <ChevronDown size={15} />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content className="dropdown-content" align="end" sideOffset={10}>
                <div className="profile-menu-heading"><strong>Alex Morgan</strong><small>alex@nex.local</small></div>
                <DropdownMenu.Separator className="dropdown-separator" />
                <DropdownMenu.Item className="dropdown-item" asChild><Link to="/profile"><User size={16} />My Profile</Link></DropdownMenu.Item>
                <DropdownMenu.Item className="dropdown-item" asChild><Link to="/settings"><Settings size={16} />Account Settings</Link></DropdownMenu.Item>
                <DropdownMenu.Item className="dropdown-item" onSelect={() => setSearchOpen(true)}><Command size={16} />Preferences</DropdownMenu.Item>
                <DropdownMenu.Item className="dropdown-item" onSelect={() => setSearchOpen(true)}><CircleHelp size={16} />Help &amp; Support</DropdownMenu.Item>
                <DropdownMenu.Separator className="dropdown-separator" />
                <DropdownMenu.Item className="dropdown-item"><LogOut size={16} />Sign Out</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </header>
      {mobileOpen && (
        <>
          <button className="mobile-overlay" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />
          <aside className="mobile-drawer">
            <div className="mobile-drawer-brand"><strong>Nex</strong><button type="button" onClick={() => setMobileOpen(false)}>×</button></div>
            <Link to="/dashboard" onClick={() => setMobileOpen(false)}>Dashboard</Link>
            <Link to="/workspaces" onClick={() => setMobileOpen(false)}><Check size={15} /> Workspaces</Link>
            <Link to="/favorites" onClick={() => setMobileOpen(false)}>Favorites</Link>
            <Link to="/recent-activity" onClick={() => setMobileOpen(false)}>Recent Activity</Link>
            <Link to="/settings" onClick={() => setMobileOpen(false)}>Settings</Link>
          </aside>
        </>
      )}
      <Dialog.Root open={searchOpen} onOpenChange={setSearchOpen}>
        <Dialog.Portal><Dialog.Overlay className="global-search-overlay" /><Dialog.Content className="global-search-dialog">
          <Dialog.Title className="visually-hidden">Global Search</Dialog.Title>
          <div className="global-search-dialog-input"><Search size={18} /><input autoFocus value={globalQuery} onChange={(event) => { setGlobalQuery(event.target.value); setWorkspaceSearch(event.target.value) }} placeholder="Search projects, documents, tasks..." /><kbd>ESC</kbd></div>
          <div className="global-search-results">
            {workspaces.filter((workspace) => workspace.name.toLowerCase().includes(globalQuery.toLowerCase())).slice(0, 5).map((workspace) => (
              <Link key={workspace.id} to={`/workspaces/${workspace.id}`} onClick={() => setSearchOpen(false)}><span className={`workspace-badge badge-${workspace.color}`}>{workspace.initials}</span><span><strong>{workspace.name}</strong><small>Workspace</small></span><ChevronRight size={15} /></Link>
            ))}
            {globalQuery && !workspaces.some((workspace) => workspace.name.toLowerCase().includes(globalQuery.toLowerCase())) && <p>No matching workspaces.</p>}
          </div>
        </Dialog.Content></Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
