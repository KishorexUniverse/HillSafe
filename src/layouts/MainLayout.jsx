import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Sidebar from '../components/Sidebar.jsx'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/analysis': 'Image Analysis',
  '/risk-map': 'Risk Assessment Map',
  '/reports': 'Reports & History',
  '/about': 'About Project',
  '/settings': 'Settings',
}

function MainLayout() {
  const location = useLocation()
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    setIsMobileOpen(false)
  }, [location.pathname])

  const pageTitle =
    location.pathname.startsWith('/analysis/')
      ? 'Analysis Results'
      : pageTitles[location.pathname] || 'Dashboard'

  return (
    <div className={`app-shell ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        isMobileOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
      {isMobileOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={() => setIsMobileOpen(false)}
          aria-label="Close navigation menu"
        />
      )}

      <div className="main-area">
        <Navbar
          title={pageTitle}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={() => setIsSidebarCollapsed((current) => !current)}
          onOpenMobileMenu={() => setIsMobileOpen(true)}
        />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
