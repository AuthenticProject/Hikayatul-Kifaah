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
        <div className="fixed bottom-16 inset-x-0 z-50 mx-4 mb-1 border border-white/15 bg-[#042A33] text-white shadow-2xl p-4 grid grid-cols-3 gap-2.5">
          {[
            { to: '/achievements', label: 'Achievements' },
            { to: '/identity',     label: 'Identity' },
            { to: '/community',    label: 'Memory Wall' },
            { to: '/legacy',       label: 'Legacy' },
            ...(isEditor ? [{ to: '/admin', label: 'Admin' }] : []),
            { to: '/submit',       label: 'Submit' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMoreOpen(false)}
              className={({ isActive }) =>
                'text-center text-xs py-2.5 px-1 border transition-colors ' +
                (isActive ? 'border-[#10DFE6] text-[#10DFE6] bg-[#10DFE6]/10' : 'border-white/15 text-white/75')
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#042A33]/95 backdrop-blur-md border-t border-white/15" aria-label="Mobile navigation">
        <div className="flex items-stretch h-16">
          {PRIMARY.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                'flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] transition-colors ' +
                (isActive ? 'text-[#10DFE6]' : 'text-white/60')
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
              (isActive ? 'text-[#10DFE6]' : 'text-white/60')
            }
          >
            <User size={20} />
            Characters
          </NavLink>
          <button
            onClick={() => setMoreOpen(v => !v)}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] text-white/60"
            aria-expanded={moreOpen}
            aria-label="More navigation options"
          >
            <MoreHorizontal size={20} />
            Worlds
          </button>
        </div>
      </nav>
    </>
  )
}
