import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'
import { DemoBanner } from './DemoBanner'
import { useAuth } from '../../contexts/AuthContext'

interface Props { children: ReactNode }

export function AppShell({ children }: Props) {
  const { isDemoMode, settings } = useAuth()
  const archiveMode = settings?.archive_mode ?? false

  return (
    <div className="min-h-screen flex flex-col">
      {isDemoMode && <DemoBanner />}
      {archiveMode && (
        <div className="bg-[#D9681E] text-white text-center text-xs py-1.5 px-4 tracking-widest uppercase font-medium">
          Archive Mode — Read Only
        </div>
      )}
      <DesktopNav />
      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      {/* Editorial Documentary Footer */}
      <footer className="hidden md:block bg-[#042A33] text-white border-t border-white/10 mt-auto">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-4">
                <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-10 w-auto object-contain brightness-110" />
                <img src="/branding/khot-lajnah1.png" alt="KIIFAH Support Logo" className="h-7 w-auto invert opacity-90" />
                <img src="/branding/kifaah-text.png" alt="Kifaah Text Effect" className="h-6 w-auto object-contain opacity-75" />
              </div>
              <p className="font-arabic text-[#10DFE6] text-xl">حِكَايَةُ كِفَاحٍ</p>
              <blockquote className="font-quote text-xl text-white/85 italic border-l-2 border-[#10DFE6] pl-4">
                “Every struggle has a story worth remembering.”
              </blockquote>
              <p className="text-xs text-white/50 max-w-sm leading-relaxed">
                Living digital chronicle of the KIIFAH committee (2026–2027). A private archive documenting moments as they happen.
              </p>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <span className="archive-index text-[#10DFE6] block">CHRONICLE CHAPTERS</span>
                <ul className="space-y-1.5 text-white/70">
                  <li><Link to="/identity" className="hover:text-white transition-colors">01 · Identity</Link></li>
                  <li><Link to="/people" className="hover:text-white transition-colors">02 · People</Link></li>
                  <li><Link to="/journey" className="hover:text-white transition-colors">03 · Journey</Link></li>
                  <li><Link to="/journal" className="hover:text-white transition-colors">04 · Journal</Link></li>
                </ul>
              </div>
              <div className="space-y-2">
                <span className="archive-index text-[#10DFE6] block">ARCHIVAL SPACES</span>
                <ul className="space-y-1.5 text-white/70">
                  <li><Link to="/archive" className="hover:text-white transition-colors">05 · Photo Archive</Link></li>
                  <li><Link to="/community" className="hover:text-white transition-colors">06 · Community</Link></li>
                  <li><Link to="/legacy" className="hover:text-white transition-colors">07 · Legacy</Link></li>
                  <li><Link to="/submit" className="hover:text-white transition-colors">08 · Submit Dispatch</Link></li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-3 text-right space-y-2 text-xs text-white/50">
              <span className="archive-index text-[#F2B84B] block">COMMITTEE SPECIFICATION</span>
              <p>Active Mandate: 2026 – 2027</p>
              <p>Design System: KIIFAH Brand Pack</p>
              <p className="font-mono text-[10px] text-white/30 pt-2">SECURE · AUTHENTICATED · LIVING</p>
            </div>
          </div>

          <div className="editorial-rule my-8 opacity-30" />

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/40">
            <span className="archive-index">HIKAYATUL KIFAAH · حِكَايَةُ كِفَاحٍ</span>
            <span>All rights reserved. Dedicated to the strive and brotherhood of KIIFAH.</span>
          </div>
        </div>
      </footer>

      <MobileNav />
    </div>
  )
}
