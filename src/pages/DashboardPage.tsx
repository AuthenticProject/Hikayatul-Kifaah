import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { Marquee } from '../components/ui/Marquee'
import { useAuth } from '../contexts/AuthContext'
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Sparkles, Trophy, Upload, Users } from 'lucide-react'

const KifaahWorld3D = lazy(() => import('../components/world/KifaahWorld3D'))

const SCENES = [
  { id: 'scene-01', num: '01', label: 'The Beginning', arabic: 'البداية' },
  { id: 'scene-02', num: '02', label: 'The People', arabic: 'الفريق' },
  { id: 'scene-03', num: '03', label: 'The Struggle', arabic: 'الكفاح' },
  { id: 'scene-04', num: '04', label: 'The Memories', arabic: 'الذكريات' },
  { id: 'scene-05', num: '05', label: 'The Legacy', arabic: 'الإرث' },
]

const MARQUEE_ITEMS = [
  'A WORLD WE BUILT TOGETHER',
  'حِكَايَةُ كِفَاحٍ',
  'NOT JUST A STORY · A JOURNEY WE LIVED',
  'KIIFAH · 2026–2027',
]

export default function DashboardPage() {
  const { profile, isContributor, settings } = useAuth()
  const archiveMode = settings?.archive_mode ?? false
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeScene, setActiveScene] = useState(0)

  // Scroll-driven camera dolly & active scene detection (with GSAP ScrollTrigger when available)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onScroll = () => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = Math.max(1, el.scrollHeight - window.innerHeight)
      const pct = Math.max(0, Math.min(1, -rect.top / scrollable))
      setScrollProgress(pct)
      const idx = Math.min(SCENES.length - 1, Math.floor(pct * SCENES.length))
      setActiveScene(idx)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    let cleanupGsap: (() => void) | undefined
    if (!reduced) {
      Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
        .then(([{ default: gsap }, { ScrollTrigger }]) => {
          gsap.registerPlugin(ScrollTrigger)
          const panels = gsap.utils.toArray<HTMLElement>('.world-reveal')
          const triggers = panels.map(panel =>
            gsap.fromTo(
              panel,
              { opacity: 0, y: 36 },
              {
                opacity: 1,
                y: 0,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: panel,
                  start: 'top 80%',
                  once: true,
                },
              },
            ),
          )
          cleanupGsap = () => {
            triggers.forEach(t => t.kill())
            ScrollTrigger.getAll().forEach(st => st.kill())
          }
        })
        .catch(() => {
          // Static fallback if GSAP fails to load
        })
    }

    return () => {
      window.removeEventListener('scroll', onScroll)
      cleanupGsap?.()
    }
  }, [])

  const scrollToScene = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <AppShell>
      <div ref={containerRef} className="relative bg-[#042A33] text-white overflow-x-clip">
        {/* Lazy-loaded 3D Spatial Maple-Leaf World */}
        <Suspense fallback={null}>
          <KifaahWorld3D scrollProgress={scrollProgress} activeScene={activeScene} />
        </Suspense>

        {/* Subtle film grain */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Igloo-style Floating HUD Telemetry & Pear-style Chapter Rail */}
        <aside
          className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
          aria-label="Scene chapter navigation"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] text-[#10DFE6]/75 uppercase mb-1">
            CAM.Z {(4.2 - scrollProgress * 1.15).toFixed(2)}
          </span>
          {SCENES.map((sc, idx) => {
            const isCurrent = activeScene === idx
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => scrollToScene(sc.id)}
                className="group flex items-center gap-2.5 text-right focus:outline-none"
                aria-label={`Jump to ${sc.label}`}
              >
                <span
                  className={`font-mono text-[10px] tracking-widest uppercase transition-all ${
                    isCurrent
                      ? 'text-[#10DFE6] opacity-100'
                      : 'text-white/40 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {sc.num} · {sc.label}
                </span>
                <span
                  className={`block transition-all ${
                    isCurrent
                      ? 'w-7 h-1.5 bg-[#10DFE6] shadow-[0_0_10px_#10DFE6]'
                      : 'w-2.5 h-1.5 bg-white/30 group-hover:bg-[#F78C28]'
                  }`}
                />
              </button>
            )
          })}
        </aside>

        {/* ─── SCENE 01 — THE BEGINNING (3D Spatial Entrance) ──────────────────── */}
        <section
          id="scene-01"
          className="relative z-10 min-h-[94vh] flex flex-col justify-between px-6 md:px-14 py-10 md:py-14"
        >
          {/* HUD Top Micro-Labels */}
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.25em] text-white/60 uppercase">
            <span className="flex items-center gap-2 text-[#10DFE6]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10DFE6] animate-pulse" />
              SCENE 01 / 05 · THE BEGINNING
            </span>
            <span>KIIFAH.WORLD // 2026–2027</span>
          </div>

          {/* Monumental Left-Anchored Typography leaving space for 3D Maple Monolith */}
          <div className="max-w-3xl space-y-7 my-auto py-12">
            <div className="flex items-center gap-4">
              <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH" className="h-12 w-auto brightness-110" />
              <img src="/branding/khot-lajnah1.png" alt="حِكَايَةُ كِفَاحٍ" className="h-8 w-auto invert opacity-85" />
            </div>

            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.3em] text-[#F78C28] uppercase">
                A WORLD WE BUILT TOGETHER
              </p>
              <h1 className="font-display leading-[0.85] tracking-tight">
                <span className="block text-[clamp(3.75rem,11vw,8.75rem)] text-white">
                  Hikayatul
                </span>
                <span className="block text-[clamp(3.75rem,11vw,8.75rem)] text-[#10DFE6] italic">
                  Kifaah
                </span>
              </h1>
              <p className="font-arabic text-2xl md:text-3xl text-[#10DFE6]/80 pt-1" lang="ar">
                حِكَايَةُ كِفَاحٍ
              </p>
            </div>

            <p className="text-sm md:text-base text-white/75 max-w-lg leading-relaxed">
              Welcome, <strong className="text-white">{profile?.full_name ?? 'Traveller'}</strong>.
              Move your cursor to shift perspective, or scroll to travel deeper into the living world of KIIFAH.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToScene('scene-02')}
                className="group inline-flex items-center gap-3 px-7 py-4 bg-[#10DFE6] hover:bg-white text-[#042A33] text-xs font-bold tracking-[0.22em] uppercase transition-all shadow-[0_0_30px_rgba(16,223,230,0.3)]"
              >
                <span>ENTER THE WORLD</span>
                <ArrowDown size={15} className="group-hover:translate-y-1 transition-transform" />
              </button>

              <Link
                to="/journey"
                className="inline-flex items-center gap-2 px-6 py-4 border border-white/25 hover:border-[#F78C28] text-white hover:text-[#F78C28] text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <Compass size={14} />
                <span>Chapter Map</span>
              </Link>

              {isContributor && !archiveMode && (
                <Link
                  to="/submit"
                  className="inline-flex items-center gap-2 px-5 py-4 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Upload size={14} />
                  <span>Add Memory</span>
                </Link>
              )}
            </div>
          </div>

          {/* HUD Bottom Micro-Label */}
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-white/45 uppercase">
            <span>NOT JUST A STORY · A JOURNEY WE LIVED</span>
            <span>SCROLL TO TRAVEL ↓</span>
          </div>
        </section>

        {/* Kinetic Turquoise Divider */}
        <div className="relative z-10 bg-[#10DFE6] text-[#042A33] py-3 font-bold border-y border-[#042A33]/20">
          <Marquee
            items={MARQUEE_ITEMS}
            speed={32}
            className="font-mono text-xs tracking-[0.28em] uppercase"
            separator="✦"
          />
        </div>

        {/* ─── SCENE 02 — THE PEOPLE (Pear-inspired Editorial Spread) ───────────── */}
        <section id="scene-02" className="relative z-10 py-28 px-6 md:px-14 bg-[#042A33]/80 backdrop-blur-[2px]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center world-reveal">
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs tracking-[0.28em] text-[#10DFE6] uppercase block">
                SCENE 02 / 05 · THE PEOPLE
              </span>
              <h2 className="font-display text-5xl sm:text-7xl leading-[0.9]">
                Every World Begins With <span className="italic text-[#10DFE6]">People</span>
              </h2>
              <p className="font-quote text-xl italic text-white/85 border-l-2 border-[#F78C28] pl-4">
                “Strangers who stepped into one room, divided the weight, and stayed until the lights went out.”
              </p>
              <Link
                to="/people"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white text-[#042A33] hover:bg-[#10DFE6] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Users size={15} />
                <span>Meet The Characters</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-end">
              <Link to="/people" className="col-span-7 aspect-[4/5] border border-white/20 overflow-hidden group relative">
                <img
                  src="/images/05-editorial-portrait.jpg"
                  alt="Editorial portrait of KIIFAH member"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <span className="absolute bottom-3 left-3 bg-[#042A33]/85 px-2.5 py-1 font-mono text-[10px] text-[#10DFE6] uppercase">
                  PORTRAIT · LEADERSHIP
                </span>
              </Link>
              <Link to="/people" className="col-span-5 aspect-[3/4] border border-[#10DFE6]/40 overflow-hidden group relative -translate-y-8">
                <img
                  src="/images/01-committee-gathering.jpg"
                  alt="Committee gathering"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <span className="absolute bottom-3 left-3 bg-[#042A33]/85 px-2.5 py-1 font-mono text-[10px] text-[#F78C28] uppercase">
                  THE FULL CADRE
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* ─── SCENE 03 — THE STRUGGLE (High-Contrast Orange & Deep Teal) ──────── */}
        <section id="scene-03" className="relative z-10 py-28 px-6 md:px-14 bg-[#F8F8F8] text-[#111D20]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center world-reveal">
            <div className="lg:col-span-7 grid grid-cols-12 gap-4 order-2 lg:order-1">
              <Link to="/journey" className="col-span-8 aspect-[16/10] border-2 border-[#042A33] overflow-hidden group relative">
                <img
                  src="/images/04-bts-preparation.jpg"
                  alt="Behind the scenes preparation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-[#F78C28] text-white px-2.5 py-1 font-mono text-[10px] uppercase font-bold">
                  03 · THE STRUGGLE
                </span>
              </Link>
              <Link to="/journey" className="col-span-4 aspect-[3/4] border-2 border-[#042A33] overflow-hidden group relative translate-y-6">
                <img
                  src="/images/02-team-working.jpg"
                  alt="Team working together"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </Link>
            </div>

            <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
              <span className="font-mono text-xs tracking-[0.28em] text-[#D9681E] uppercase block">
                SCENE 03 / 05 · THE STRUGGLE
              </span>
              <h2 className="font-display text-5xl sm:text-7xl leading-[0.9] text-[#042A33]">
                Built Through <span className="italic text-[#D9681E]">Friction</span>
              </h2>
              <p className="text-sm sm:text-base text-[#526266] leading-relaxed">
                Midnight rehearsals, heavy gear, impossible deadlines, and silent persistence.
                Explore all five chapters of our four-month mandate.
              </p>
              <Link
                to="/journey"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#042A33] hover:bg-[#D9681E] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Compass size={15} />
                <span>Explore 5 Chapters</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* ─── SCENE 04 — THE MEMORIES (Photographic Artifacts) ────────────────── */}
        <section id="scene-04" className="relative z-10 py-28 px-6 md:px-14 bg-[#004652]/90">
          <div className="max-w-7xl mx-auto space-y-12 world-reveal">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
              <div>
                <span className="font-mono text-xs tracking-[0.28em] text-[#10DFE6] uppercase block mb-2">
                  SCENE 04 / 05 · THE MEMORIES
                </span>
                <h2 className="font-display text-5xl sm:text-7xl leading-[0.9]">
                  Artifacts We <span className="italic text-[#F78C28]">Preserved</span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/archive"
                  className="px-5 py-3 bg-[#10DFE6] text-[#042A33] hover:bg-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <span>Open Photo Archive</span>
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  to="/achievements"
                  className="px-5 py-3 border border-[#F78C28] text-[#F78C28] hover:bg-[#F78C28] hover:text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <Trophy size={14} />
                  <span>Achievements</span>
                </Link>
              </div>
            </div>

            <div className="grid md:grid-cols-12 gap-5">
              <Link to="/archive" className="md:col-span-6 aspect-[16/10] border border-white/20 overflow-hidden group relative">
                <img
                  src="/images/06-candid-laughter.jpg"
                  alt="Candid laughter"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#042A33]/90 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 font-display text-2xl text-white">Unscripted Joy</span>
              </Link>
              <Link to="/archive" className="md:col-span-3 aspect-[4/5] border border-white/20 overflow-hidden group relative">
                <img
                  src="/images/03-documentary-meeting.jpg"
                  alt="Committee meeting"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#042A33]/90 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 font-display text-xl text-white">Roundtable</span>
              </Link>
              <Link to="/archive" className="md:col-span-3 aspect-[4/5] border border-white/20 overflow-hidden group relative">
                <img
                  src="/images/09-stage-preparation.jpg"
                  alt="Stage preparation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#042A33]/90 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 font-display text-xl text-white">Lights Up</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ─── SCENE 05 — THE LEGACY (Collective Closing Composition) ──────────── */}
        <section id="scene-05" className="relative z-10 py-32 px-6 md:px-14 bg-[#042A33]/85 text-center">
          <div className="max-w-3xl mx-auto space-y-6 world-reveal">
            <span className="font-mono text-xs tracking-[0.28em] text-[#F78C28] uppercase block">
              SCENE 05 / 05 · THE LEGACY
            </span>
            <MapleLeafMotif variant="single" size="md" floating opacity={0.9} className="mx-auto" />
            <p className="font-arabic text-3xl md:text-4xl text-[#10DFE6]" lang="ar">حِكَايَةُ كِفَاحٍ</p>
            <blockquote className="font-quote text-[clamp(1.75rem,4.5vw,3.35rem)] leading-tight italic text-white">
              “We came as a team. We struggled as one. And this journey will always be ours.”
            </blockquote>
            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Link
                to="/legacy"
                className="px-7 py-3.5 bg-[#10DFE6] text-[#042A33] hover:bg-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
              >
                <Sparkles size={14} />
                <span>Enter The Legacy</span>
              </Link>
              <Link
                to="/community"
                className="px-7 py-3.5 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Sign Memory Wall
              </Link>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  )
}
