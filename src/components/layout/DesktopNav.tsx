import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { UserMenu } from './UserMenu'
import { DEFAULT_SECTION_VISIBILITY, type SectionKey } from '../../lib/chronicle'

const NAV_LINKS: { to: string; label: string; key?: SectionKey }[] = [
  { to: '/dashboard',  label: 'Home' },
  { to: '/identity',   label: 'Identity',  key: 'identity' },
  { to: '/people',     label: 'People',    key: 'people' },
  { to: '/journey',    label: 'Journey',   key: 'journey' },
  { to: '/journal',    label: 'Journal',   key: 'journal' },
  { to: '/archive',    label: 'Archive',   key: 'archive' },
  { to: '/community',  label: 'Community', key: 'community' },
  { to: '/legacy',     label: 'Legacy',    key: 'legacy' },
]

export function DesktopNav() {
  const { isEditor, isSuperAdmin, settings } = useAuth()
  const vis = settings?.section_visibility ?? DEFAULT_SECTION_VISIBILITY

  const visibleLinks = NAV_LINKS.filter(l => !l.key || vis[l.key] !== 'hidden')

  return (
    <header className="hidden md:block sticky top-0 z-40 bg-[#F8F8F8]/95 backdrop-blur-sm border-b border-[#DCE3E5]">
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-8" aria-label="Main navigation">
        <Link to="/dashboard" className="flex items-center gap-2.5 shrink-0 group">
          <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-9 w-auto object-contain" />
          <img src="/branding/khot-lajnah1.png" alt="حِكَايَةُ كِفَاحٍ" className="h-6 w-auto object-contain opacity-85 hidden sm:block" />
        </Link>

        <div className="flex items-center gap-1 overflow-x-auto">
          {visibleLinks.map(({ to, label, key }) => {
            const avail = key ? vis[key] : 'available'
            return (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-3 py-1 text-sm rounded-sm transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ` +
                  (isActive
                    ? 'text-[#006071] font-medium bg-[#006071]/8'
                    : avail === 'coming_later'
                      ? 'text-[#526266]/60 hover:text-[#111D20] hover:bg-[#DCE3E5]/60'
                      : 'text-[#526266] hover:text-[#111D20] hover:bg-[#DCE3E5]/60')
                }
              >
                {label}
                {avail === 'ongoing' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10DFE6]" title="Actively updated" />
                )}
              </NavLink>
            )
          })}
          {(isEditor || isSuperAdmin) && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `px-3 py-1 text-sm rounded-sm transition-colors ml-2 border whitespace-nowrap ` +
                (isActive
                  ? 'text-[#006071] border-[#006071]/30 bg-[#006071]/5'
                  : 'text-[#526266] border-[#DCE3E5] hover:border-[#006071]/30 hover:text-[#006071]')
              }
            >
              Admin
            </NavLink>
          )}
        </div>

        <UserMenu />
      </nav>
    </header>
  )
}
