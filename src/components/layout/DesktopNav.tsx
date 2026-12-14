import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { UserMenu } from './UserMenu'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Compass, Menu, X } from 'lucide-react'

const CORE_WORLDS = [
  { to: '/dashboard', label: 'Entrance' },
  { to: '/journey', label: 'Journey' },
  { to: '/people', label: 'Characters' },
  { to: '/archive', label: 'Archive' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/legacy', label: 'Legacy' },
]

const FULL_INDEX = [
  { num: '01', to: '/dashboard', label: 'The Entrance', arabic: 'البداية', desc: 'Not just a story. A journey we lived.', image: '/images/01-committee-gathering.jpg' },
  { num: '02', to: '/journey', label: 'Journey Map', arabic: 'خريطة الرحلة', desc: 'Five interactive chapters of our four-month story.', image: '/images/08-empty-venue.jpg' },
  { num: '03', to: '/people', label: 'The Characters', arabic: 'فريق الكفاح', desc: 'Portraits, roles, and personal contributions.', image: '/images/05-editorial-portrait.jpg' },
  { num: '04', to: '/archive', label: 'Memory Archive', arabic: 'أرشيف الذكريات', desc: 'Visual-first photography & candid moments.', image: '/images/06-candid-laughter.jpg' },
  { num: '05', to: '/achievements', label: 'Achievements', arabic: 'الإنجازات', desc: 'Collectible milestones & completed missions.', image: '/images/09-stage-preparation.jpg' },
  { num: '06', to: '/journal', label: 'Field Journal', arabic: 'اليوميات', desc: 'Behind-the-scenes dispatches & stories.', image: '/images/04-bts-preparation.jpg' },
  { num: '07', to: '/identity', label: 'Identity & Ethos', arabic: 'الهوية', desc: 'Logo philosophy, colors, and manifesto.', image: '/images/03-documentary-meeting.jpg' },
  { num: '08', to: '/community', label: 'Memory Wall', arabic: 'جدار الذكريات', desc: 'Personal notes & reflections from the team.', image: '/images/02-team-working.jpg' },
  { num: '09', to: '/legacy', label: 'The Legacy', arabic: 'الإرث', desc: 'Final group portrait, montage, and yearbook.', image: '/images/01-committee-gathering.jpg' },
]

export function DesktopNav() {
  const { isEditor, isContributor } = useAuth()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <header
        className={`hidden md:block sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#042A33]/92 backdrop-blur-md border-b border-white/10 text-white'
            : 'bg-[#042A33] border-b border-white/10 text-white'
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6"
          aria-label="Main navigation"
        >
          {/* Brand Signature */}
          <Link to="/dashboard" className="flex items-center gap-3 shrink-0 group" aria-label="Hikayatul Kifaah home">
            <img
              src="/branding/kifah-fix-bwangett.png"
              alt="KIIFAH"
              className="h-9 w-auto object-contain brightness-110 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden lg:block leading-none">
              <span className="font-display text-lg tracking-wide text-white block">Hikayatul Kifaah</span>
              <span className="font-mono text-[9px] tracking-[0.25em] text-[#10DFE6] uppercase">2026–2027</span>
            </div>
          </Link>

          {/* Core Worlds Pill Bar */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-2 py-1">
            {CORE_WORLDS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#10DFE6] text-[#042A33] font-bold'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right Controls: Index Overlay + User */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#10DFE6]/40 text-[#10DFE6] hover:bg-[#10DFE6] hover:text-[#042A33] text-xs font-mono uppercase tracking-wider transition-colors"
              aria-label="Open full chronicle index"
            >
              <Menu size={14} />
              <span>Worlds</span>
            </button>
            <UserMenu />
          </div>
        </nav>
      </header>

      {/* Full-Screen Editorial Worlds Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#042A33] text-white flex flex-col justify-between overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Chronicle Worlds Menu"
          >
            <div className="grain-overlay" aria-hidden="true" />

            {/* Top bar */}
            <div className="max-w-7xl w-full mx-auto px-6 md:px-12 h-20 flex items-center justify-between border-b border-white/10 relative z-10">
              <div className="flex items-center gap-3">
                <Compass size={16} className="text-[#10DFE6]" />
                <span className="archive-index text-[#10DFE6]">CHRONICLE INDEX · ALL WORLDS</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-[#10DFE6] text-xs font-mono uppercase tracking-wider transition-colors"
                aria-label="Close menu"
              >
                <X size={15} /> Close
              </button>
            </div>

            {/* Main split: Giant numbered links + live photograph preview */}
            <div className="max-w-7xl w-full mx-auto px-6 md:px-12 py-10 grid lg:grid-cols-12 gap-10 items-center relative z-10 flex-1">
              <div className="lg:col-span-7 space-y-1">
                {FULL_INDEX.map((item, idx) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline justify-between gap-4 py-2.5 border-b border-white/10 hover:border-[#10DFE6] transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#F78C28]">{item.num}</span>
                      <span className="font-display text-3xl md:text-4xl text-white group-hover:text-[#10DFE6] group-hover:italic transition-all">
                        {item.label}
                      </span>
                      <span className="font-arabic text-lg text-white/40 group-hover:text-[#10DFE6]/80 hidden sm:inline" lang="ar">
                        {item.arabic}
                      </span>
                    </div>
                    <ArrowUpRight size={18} className="text-white/30 group-hover:text-[#10DFE6] transition-colors shrink-0" />
                  </Link>
                ))}
              </div>

              <div className="hidden lg:block lg:col-span-5">
                <div className="relative aspect-[4/5] bg-[#004652] border border-white/15 overflow-hidden shadow-2xl">
                  <img
                    src={FULL_INDEX[hoveredIdx].image}
                    alt={FULL_INDEX[hoveredIdx].label}
                    className="w-full h-full object-cover opacity-85 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 space-y-1">
                    <span className="archive-index text-[#F78C28]">WORLD {FULL_INDEX[hoveredIdx].num}</span>
                    <p className="font-display text-3xl text-white">{FULL_INDEX[hoveredIdx].label}</p>
                    <p className="text-xs text-white/75">{FULL_INDEX[hoveredIdx].desc}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom utility strip */}
            <div className="max-w-7xl w-full mx-auto px-6 md:px-12 py-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs relative z-10">
              <span className="font-mono text-white/45">NOT JUST A STORY · A JOURNEY WE LIVED</span>
              <div className="flex items-center gap-3">
                {isContributor && (
                  <Link to="/submit" onClick={() => setMenuOpen(false)} className="px-4 py-1.5 bg-[#F78C28] text-white font-semibold uppercase tracking-wider">
                    Submit Moment
                  </Link>
                )}
                {isEditor && (
                  <Link to="/admin" onClick={() => setMenuOpen(false)} className="px-4 py-1.5 border border-white/25 hover:border-[#10DFE6] text-white/80 uppercase tracking-wider">
                    Admin Studio
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
