import { useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { AppShell } from '../../components/layout/AppShell'
import { useAuth } from '../../contexts/AuthContext'
import {
  LayoutDashboard,
  FileText,
  Inbox,
  Users,
  Layers,
  Image,
  Settings,
  History,
  Download,
  Menu,
  X,
} from 'lucide-react'

const ADMIN_NAV = [
  { to: '/admin',             label: 'Overview',      Icon: LayoutDashboard, end: true },
  { to: '/admin/content',     label: 'Content',       Icon: FileText },
  { to: '/admin/submissions', label: 'Submissions',   Icon: Inbox },
  { to: '/admin/members',     label: 'Members',       Icon: Users },
  { to: '/admin/divisions',   label: 'Divisions',     Icon: Layers },
  { to: '/admin/media',       label: 'Media Library', Icon: Image },
  { to: '/admin/audit-log',   label: 'Audit Log',     Icon: History },
]

export default function AdminPage() {
  const { isAdmin, role } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const renderLinks = (onClick?: () => void) => (
    <>
      {ADMIN_NAV.map(({ to, label, Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onClick}
          className={({ isActive }) =>
            'flex items-center gap-2.5 px-3 py-2 text-sm rounded-sm transition-colors ' +
            (isActive
              ? 'bg-[#006071]/10 text-[#006071] font-medium'
              : 'text-[#526266] hover:bg-[#DCE3E5]/60 hover:text-[#111D20]')
          }
        >
          <Icon size={15} /> {label}
        </NavLink>
      ))}
      {isAdmin && (
        <>
          <NavLink
            to="/admin/export"
            onClick={onClick}
            className={({ isActive }) =>
              'flex items-center gap-2.5 px-3 py-2 text-sm rounded-sm transition-colors mt-3 border-t border-[#DCE3E5] pt-3 ' +
              (isActive
                ? 'bg-[#006071]/10 text-[#006071] font-medium'
                : 'text-[#526266] hover:bg-[#DCE3E5]/60 hover:text-[#111D20]')
            }
          >
            <Download size={15} /> Archive Export
          </NavLink>
          <NavLink
            to="/admin/settings"
            onClick={onClick}
            className={({ isActive }) =>
              'flex items-center gap-2.5 px-3 py-2 text-sm rounded-sm transition-colors ' +
              (isActive
                ? 'bg-[#006071]/10 text-[#006071] font-medium'
                : 'text-[#526266] hover:bg-[#DCE3E5]/60 hover:text-[#111D20]')
            }
          >
            <Settings size={15} /> Homepage &amp; Settings
          </NavLink>
        </>
      )}
    </>
  )

  return (
    <AppShell>
      <div className="flex flex-col md:flex-row min-h-[80vh]">
        {/* Mobile Admin Header */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-[#DCE3E5]">
          <div>
            <span className="archive-index text-[#006071] font-semibold">ADMIN STUDIO</span>
            {role && <span className="ml-2 text-[10px] font-mono text-[#526266]">({role})</span>}
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(v => !v)}
            className="p-1.5 border border-[#DCE3E5] text-[#111D20]"
            aria-label="Toggle admin navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden bg-white border-b border-[#DCE3E5] p-3 space-y-1" aria-label="Mobile admin navigation">
            {renderLinks(() => setMobileMenuOpen(false))}
          </nav>
        )}

        {/* Persistent Desktop Sidebar */}
        <aside className="hidden md:block w-56 shrink-0 border-r border-[#DCE3E5] bg-white py-6 px-3">
          <div className="px-3 mb-4">
            <p className="text-[10px] text-[#006071] font-semibold tracking-widest uppercase">Admin Studio</p>
            {role && <p className="text-[10px] font-mono text-[#526266] mt-0.5 uppercase">Role: {role}</p>}
          </div>
          <nav className="space-y-0.5" aria-label="Admin sidebar navigation">
            {renderLinks()}
          </nav>
        </aside>

        <main className="flex-1 p-6 md:p-8 overflow-auto bg-[#F8F8F8]">
          <Outlet />
        </main>
      </div>
    </AppShell>
  )
}
