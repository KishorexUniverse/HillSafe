import { Bell, ChevronRight, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import Button from './ui/Button.jsx'

function Navbar({
  title,
  isSidebarCollapsed,
  onToggleSidebar,
  onOpenMobileMenu,
}) {
  return (
    <header className="topbar">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="outline"
          iconOnly
          className="menu-button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </Button>
        <Button
          variant="outline"
          iconOnly
          className="hidden md:inline-flex"
          onClick={onToggleSidebar}
          aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isSidebarCollapsed ? (
            <PanelLeftOpen size={20} />
          ) : (
            <PanelLeftClose size={20} />
          )}
        </Button>

        <div className="topbar-heading">
          <h1 className="topbar-title">{title}</h1>
          <p className="breadcrumb">
            <span>HillSafe</span>
            <ChevronRight size={12} aria-hidden="true" />
            <span>{title}</span>
          </p>
        </div>
      </div>

      <div className="topbar-actions">
        <Button
          variant="outline"
          iconOnly
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={19} />
        </Button>
        <div className="profile-placeholder" aria-label="User profile placeholder">
          <span className="profile-avatar">HS</span>
          <span className="profile-copy">
            <span className="profile-name">Project User</span>
            <span className="profile-role">Workspace</span>
          </span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
