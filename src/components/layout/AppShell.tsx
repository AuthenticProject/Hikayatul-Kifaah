import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'
import { DemoBanner } from './DemoBanner'
import { CustomCursor } from '../ui/CustomCursor'
import { KifaahPreloader } from '../ui/KifaahPreloader'
import { PageTransition } from '../ui/PageTransition'
import { BackToTop } from '../ui/BackToTop'
import { useAuth } from '../../contexts/AuthContext'

interface Props { children: ReactNode }

const PRELOADER_KEY = 'kifaah_preloader_shown'

export function AppShell({ children }: Props) {
  const { isDemoMode, settings } = useAuth()
  const archiveMode = settings?.archive_mode ?? false
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  )

  useEffect(() => {
    const goOffline = () => setIsOffline(true)
    const goOnline = () => setIsOffline(false)
    window.addEventListener('offline', goOffline)
    window.addEventListener('online', goOnline)
    return () => {
      window.removeEventListener('offline', goOffline)
      window.removeEventListener('online', goOnline)
    }
  }, [])
  const [preloaderDone, setPreloaderDone] = useState(() => {
    // Show preloader once per session
    if (typeof window === 'undefined') return true
    return sessionStorage.getItem(PRELOADER_KEY) === 'true'
  })

  const lenisRef = useRef<{ destroy: () => void } | null>(null)

  useEffect(() => {
    // Initialize Lenis smooth scroll
    let lenis: { destroy: () => void } | null = null
    const initLenis = async () => {
      try {
        const { default: Lenis } = await import('lenis')
        lenis = new Lenis({
          duration: 1.1,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        }) as unknown as { destroy: () => void }
        lenisRef.current = lenis

        const raf = (time: number) => {
          // @ts-expect-error lenis raf
          lenis?.raf(time)
          requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)
      } catch {
        // Lenis failed to load — fall back to native scroll
      }
    }

    // Only init if user hasn't requested reduced motion
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      initLenis()
    }

    return () => {
      lenis?.destroy()
    }
  }, [])

  const handlePreloaderComplete = () => {
    sessionStorage.setItem(PRELOADER_KEY, 'true')
    setPreloaderDone(true)
  }

  return (
    <>
      {/* Skip to content accessibility link */}
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Custom Cursor — desktop only */}
      <CustomCursor />

      {/* Preloader — once per session */}
      {!preloaderDone && (
        <KifaahPreloader onComplete={handlePreloaderComplete} />
      )}

      <div className="min-h-screen flex flex-col">
        {isOffline && (
          <div role="status" className="bg-[#111D20] text-[#F2B84B] text-center text-xs py-1.5 px-4 tracking-wide">
            You appear to be offline. Changes will not sync until connection is restored.
          </div>
        )}
        {isDemoMode && <DemoBanner />}
        {archiveMode && (
          <div className="bg-[#D9681E] text-white text-center text-xs py-1.5 px-4 tracking-widest uppercase font-medium">
            Archive Mode — Read Only
          </div>
        )}
        <DesktopNav />
        <main id="main-content" className="flex-1 pb-20 md:pb-0">
          <PageTransition>
            {children}
          </PageTransition>
        </main>

        {/* Editorial Documentary Footer */}
        <footer className="hidden md:block bg-[#042A33] text-white border-t border-white/10 mt-auto relative overflow-hidden">
          {/* Grain overlay */}
          <div className="grain-overlay" aria-hidden="true" />

          {/* Maple leaf background accent */}
          <div className="absolute right-16 top-8 opacity-5 pointer-events-none select-none" aria-hidden="true">
            <svg width="280" height="280" viewBox="0 0 100 100" fill="currentColor" className="text-[#10DFE6]">
              <path d="M50 2 L60 14 L74 8 L67 23 L82 20 L78 36 L93 38 L84 52 L98 60 L80 62 L84 76 L68 70 L63 85 L50 76 L37 85 L32 70 L16 76 L20 62 L2 60 L16 52 L7 38 L22 36 L18 20 L33 23 L26 8 L40 14 Z"/>
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 relative z-10">
            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-4">
                  <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-10 w-auto object-contain brightness-110" />
                  <img src="/branding/khot-lajnah1.png" alt="KIIFAH Support Logo" className="h-7 w-auto invert opacity-90" />
                  <img src="/branding/kifaah-text.png" alt="Kifaah Text Effect" className="h-6 w-auto object-contain opacity-75" />
                </div>
                <p className="font-arabic text-[#10DFE6] text-xl">حِكَايَةُ كِفَاحٍ</p>
                <blockquote className="font-quote text-xl text-white/85 italic border-l-2 border-[#10DFE6] pl-4">
                  "Every struggle has a story worth remembering."
                </blockquote>
                <p className="text-xs text-white/50 max-w-sm leading-relaxed">
                  Living digital chronicle of the KIIFAH committee (2026–2027). A private archive documenting moments as they happen.
                </p>
              </div>

              <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <span className="archive-index text-[#10DFE6] block">Chronicle Chapters</span>
                  <ul className="space-y-1.5 text-white/70">
                    <li><Link to="/identity" className="hover:text-white transition-colors link-underline">01 · Identity</Link></li>
                    <li><Link to="/people" className="hover:text-white transition-colors link-underline">02 · People</Link></li>
                    <li><Link to="/journey" className="hover:text-white transition-colors link-underline">03 · Journey</Link></li>
                    <li><Link to="/journal" className="hover:text-white transition-colors link-underline">04 · Journal</Link></li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <span className="archive-index text-[#10DFE6] block">Archival Spaces</span>
                  <ul className="space-y-1.5 text-white/70">
                    <li><Link to="/archive" className="hover:text-white transition-colors link-underline">05 · Photo Archive</Link></li>
                    <li><Link to="/community" className="hover:text-white transition-colors link-underline">06 · Community</Link></li>
                    <li><Link to="/legacy" className="hover:text-white transition-colors link-underline">07 · Legacy</Link></li>
                    <li><Link to="/submit" className="hover:text-white transition-colors link-underline">08 · Submit</Link></li>
                  </ul>
                </div>
              </div>

              <div className="md:col-span-3 text-right space-y-2 text-xs text-white/50">
                <span className="archive-index text-[#F2B84B] block">Committee Specification</span>
                <p>Active Mandate: 2026 – 2027</p>
                <p>Design System: KIIFAH Brand Pack</p>
                <p className="font-mono text-[10px] text-white/30 pt-2 group cursor-default" title="2026–2027 Committee Edition">
                  <span className="group-hover:hidden">SECURE · AUTHENTICATED · LIVING</span>
                  <span className="hidden group-hover:inline text-[#10DFE6]">v2026 · KIIFAH · NOT JUST A STORY, A JOURNEY WE LIVED</span>
                </p>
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
        <BackToTop />
      </div>
    </>
  )
}
