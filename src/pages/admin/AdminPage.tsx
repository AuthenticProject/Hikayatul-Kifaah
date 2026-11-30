import { Outlet, NavLink } from 'react-router-dom'
import { AppShell } from '../../components/layout/AppShell'
import { useAuth } from '../../contexts/AuthContext'
import { LayoutDashboard, FileText, Inbox, Users, Layers, Image, Settings } from 'lucide-react'

const ADMIN_NAV = [
  { to: '/admin',             label: 'Overview',      Icon: LayoutDashboard, end: true },
  { to: '/admin/content',     label: 'Content',       Icon: FileText },
  { to: '/admin/submissions', label: 'Submissions',   Icon: Inbox },
  { to: '/admin/members',     label: 'Members',       Icon: Users },
  { to: '/admin/divisions',   label: 'Divisions',     Icon: Layers },
  { to: '/admin/media',       label: 'Media Library', Icon: Image },
]

export default function AdminPage() {
  const { isSuperAdmin } = useAuth()

  return (
    <AppShell>
      <div className="flex min-h-[80vh]">
        {/* Sidebar */}
        <aside className="hidden md:block w-52 shrink-0 border-r border-[#DCE3E5] bg-white py-6 px-3">
          <p className="text-[9px] text-[#526266] tracking-widest uppercase px-3 mb-3">Admin Studio</p>
          <nav className="space-y-0.5">
            {ADMIN_NAV.map(({ to, label, Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  'flex items-center gap-2.5 px-3 py-2 text-sm rounded-sm transition-colors ' +
                  (isActive ? 'bg-[#006071]/8 text-[#006071] font-medium' : 'text-[#526266] hover:bg-[#DCE3E5]/60 hover:text-[#111D20]')
                }
              >
                <Icon size={15} /> {label}
              </NavLink>
            ))}
            {isSuperAdmin && (
              <NavLink
                to="/admin/settings"
                className={({ isActive }) =>
                  'flex items-center gap-2.5 px-3 py-2 text-sm rounded-sm transition-colors mt-3 border-t border-[#DCE3E5] pt-3 ' +
                  (isActive ? 'bg-[#006071]/8 text-[#006071] font-medium' : 'text-[#526266] hover:bg-[#DCE3E5]/60')
                }
              >
                <Settings size={15} /> Settings
              </NavLink>
            )}
          </nav>
        </aside>
        <main className="flex-1 p-6 md:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </AppShell>
  )
}
