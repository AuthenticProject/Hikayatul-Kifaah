import { NavLink } from 'react-router-dom'
import { Home, Compass, BookOpen, Archive, User, MoreHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const PRIMARY = [
  { to: '/dashboard', label: 'Home',    Icon: Home },
  { to: '/journey',   label: 'Journey', Icon: Compass },
  { to: '/journal',   label: 'Journal', Icon: BookOpen },
  { to: '/archive',   label: 'Archive', Icon: Archive },
]

export function MobileNav() {
  const [moreOpen, setMoreOpen] = useState(false)
  const { isEditor } = useAuth()

  return (
    <>
      {moreOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={() => setMoreOpen(false)}
          aria-hidden
        />
      )}
      {moreOpen && (
        <div className="fixed bottom-16 inset-x-0 z-50 mx-4 mb-1 rounded-lg border border-[#DCE3E5] bg-[#F8F8F8] shadow-xl p-4 grid grid-cols-3 gap-3">
          {[
            { to: '/identity',  label: 'Identity' },
            { to: '/people',    label: 'People' },
            { to: '/community', label: 'Community' },
            { to: '/legacy',    label: 'Legacy' },
            ...(isEditor ? [{ to: '/admin', label: 'Admin' }] : []),
            { to: '/submit',    label: 'Submit' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMoreOpen(false)}
              className={({ isActive }) =>
                'text-center text-xs py-2 px-1 rounded border transition-colors ' +
                (isActive ? 'border-[#006071] text-[#006071] bg-[#006071]/5' : 'border-[#DCE3E5] text-[#526266]')
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F8F8F8]/95 backdrop-blur-sm border-t border-[#DCE3E5]" aria-label="Mobile navigation">
        <div className="flex items-stretch h-16">
          {PRIMARY.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                'flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] transition-colors ' +
                (isActive ? 'text-[#006071]' : 'text-[#526266]')
              }
            >
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
          <NavLink
            to="/people"
            className={({ isActive }) =>
              'flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] transition-colors ' +
              (isActive ? 'text-[#006071]' : 'text-[#526266]')
            }
          >
            <User size={20} />
            People
          </NavLink>
          <button
            onClick={() => setMoreOpen(v => !v)}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] text-[#526266]"
            aria-expanded={moreOpen}
            aria-label="More navigation options"
          >
            <MoreHorizontal size={20} />
            More
          </button>
        </div>
      </nav>
    </>
  )
}
