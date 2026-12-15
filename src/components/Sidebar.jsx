import {
  BarChart3,
  FileClock,
  Info,
  Map,
  Mountain,
  ScanLine,
  Settings,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Button from './ui/Button.jsx'

const navigationItems = [
  { label: 'Dashboard', path: '/dashboard', icon: BarChart3 },
  { label: 'Image Analysis', path: '/analysis', icon: ScanLine },
  { label: 'Risk Assessment Map', path: '/risk-map', icon: Map },
  { label: 'Reports & History', path: '/reports', icon: FileClock },
  { label: 'About Project', path: '/about', icon: Info },
  { label: 'Settings', path: '/settings', icon: Settings },
]

function Sidebar({ isMobileOpen, onClose }) {
  return (
    <aside
      className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}
      aria-label="Primary navigation"
    >
      <div className="sidebar-brand">
        <span className="brand-mark" aria-hidden="true">
          <Mountain size={22} />
        </span>
        <span className="brand-copy">
          <span className="brand-name">HillSafe</span>
          <span className="brand-caption">Road Risk Intelligence</span>
        </span>
        <Button
          variant="ghost"
          iconOnly
          className="sidebar-close-button ml-auto text-white"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <X size={20} />
        </Button>
      </div>

      <nav className="sidebar-nav">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
            onClick={onClose}
            title={label}
          >
            <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <p className="sidebar-footer">
        Environmental monitoring foundation
      </p>
    </aside>
  )
}

export default Sidebar
