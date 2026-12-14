import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { UserMenu } from './UserMenu'
import { DEFAULT_SECTION_VISIBILITY, type SectionKey } from '../../lib/chronicle'
import { useEffect, useRef, useState } from 'react'

const NAV_LINKS: { to: string; label: string; key?: SectionKey }[] = [
  { to: '/dashboard',  label: 'Home' },
  { to: '/identity',   label: 'Identity',  key: 'identity' },
  { to: '/people',     label: 'People',    key: 'people' },
  { to: '/journey',      label: 'Journey',      key: 'journey' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/journal',      label: 'Journal',      key: 'journal' },
  { to: '/archive',    label: 'Archive',   key: 'archive' },
  { to: '/community',  label: 'Community', key: 'community' },
  { to: '/legacy',     label: 'Legacy',    key: 'legacy' },
]

export function DesktopNav() {
  const { isEditor, isSuperAdmin, settings } = useAuth()
  const vis = settings?.section_visibility ?? DEFAULT_SECTION_VISIBILITY
  const { pathname } = useLocation()

  const visibleLinks = NAV_LINKS.filter(l => !l.key || vis[l.key] !== 'hidden')

  // Scroll hide/show behaviour
  const [hidden, setHidden] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setAtTop(y < 20)
      if (y > lastScrollY.current + 6 && y > 80) {
        setHidden(true)
      } else if (y < lastScrollY.current - 4) {
        setHidden(false)
      }
      lastScrollY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Reset on route change
  useEffect(() => {
    setHidden(false)
    setAtTop(true)
    lastScrollY.current = 0
  }, [pathname])

  return (
    <header
      className={`hidden md:block sticky top-0 z-40 desktop-nav border-b ${
        atTop
          ? 'bg-[#F8F8F8]/90 border-[#DCE3E5]/60 backdrop-blur-sm'
          : 'bg-[#F8F8F8]/97 border-[#DCE3E5] backdrop-blur-md'
      } ${hidden ? 'nav-hidden' : 'nav-visible'}`}
    >
      <nav
        className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-8"
        aria-label="Main navigation"
      >
        {/* Logo trio */}
        <Link to="/dashboard" className="flex items-center gap-2.5 shrink-0 group" aria-label="Hikayatul Kifaah home">
          <img
            src="/branding/kifah-fix-bwangett.png"
            alt="KIIFAH"
            className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <img
            src="/branding/khot-lajnah1.png"
            alt="حِكَايَةُ كِفَاحٍ"
            className="h-6 w-auto object-contain opacity-80 hidden lg:block"
          />
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar">
          {visibleLinks.map(({ to, label, key }) => {
            const avail = key ? vis[key] : 'available'
            return (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative px-3 py-1.5 text-sm transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ` +
                  (isActive
                    ? 'text-[#006071] font-medium'
                    : avail === 'coming_later'
                      ? 'text-[#526266]/55 hover:text-[#111D20]'
                      : 'text-[#526266] hover:text-[#111D20]')
                }
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {avail === 'ongoing' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10DFE6]" title="Actively updated" />
                    )}
                    {/* Animated underline for active */}
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-[1.5px] bg-[#006071] origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            )
          })}
          {(isEditor || isSuperAdmin) && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `px-3 py-1 text-sm transition-colors ml-2 border whitespace-nowrap ` +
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
