import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppShell } from '../components/layout/AppShell'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { Marquee } from '../components/ui/Marquee'
import { useAuth } from '../contexts/AuthContext'
import { ArrowRight, ArrowUpRight, Compass, Sparkles, Upload } from 'lucide-react'

const MARQUEE_ITEMS = [
  'NOT JUST A STORY · A JOURNEY WE LIVED',
  'حِكَايَةُ كِفَاحٍ',
  'HIKAYATUL KIFAAH',
  '2026 — 2027',
  'DIGITAL MEMORY MUSEUM',
]

const WORLDS = [
  {
    num: '01',
    title: 'Journey Map',
    arabic: 'خريطة الرحلة',
    subtitle: 'Five interactive chapters from the first blank whiteboard to the final gathering.',
    to: '/journey',
    image: '/images/08-empty-venue.jpg',
    accent: '#10DFE6',
    span: 'lg:col-span-7',
  },
  {
    num: '02',
    title: 'The Characters',
    arabic: 'فريق الكفاح',
    subtitle: 'Meet the people, divisions, and voices behind every late night.',
    to: '/people',
    image: '/images/05-editorial-portrait.jpg',
    accent: '#F78C28',
    span: 'lg:col-span-5',
  },
  {
    num: '03',
    title: 'Memory Archive',
    arabic: 'أرشيف الذكريات',
    subtitle: 'Behind the scenes, candid laughter, and the little things we never want to forget.',
    to: '/archive',
    image: '/images/06-candid-laughter.jpg',
    accent: '#10DFE6',
    span: 'lg:col-span-5',
  },
  {
    num: '04',
    title: 'Achievements',
    arabic: 'الإنجازات والأوسمة',
    subtitle: 'Collectible milestones and missions completed together.',
    to: '/achievements',
    image: '/images/09-stage-preparation.jpg',
    accent: '#F78C28',
    span: 'lg:col-span-7',
  },
]

export default function DashboardPage() {
  const { profile, isContributor, settings } = useAuth()
  const archiveMode = settings?.archive_mode ?? false

  return (
    <AppShell>
      {/* ─── 1. FULL-SCREEN CINEMATIC ENTRANCE ───────────────────────────────── */}
      <section
        className="relative min-h-[92vh] bg-[#042A33] text-white overflow-hidden flex items-center"
        aria-label="The Entrance"
      >
        {/* Full-bleed background photograph */}
        <img
          src="/images/01-committee-gathering.jpg"
          alt="KIIFAH committee gathered together"
          className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#042A33] via-[#042A33]/85 to-[#042A33]/40"
          aria-hidden="true"
        />
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-7xl w-full mx-auto px-6 md:px-12 py-16 md:py-24 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left — Monumental Portfolio Typography */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="flex flex-wrap items-center gap-4"
            >
              <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Logo" className="h-14 w-auto brightness-110" />
              <img src="/branding/khot-lajnah1.png" alt="حِكَايَةُ كِفَاحٍ" className="h-9 w-auto invert opacity-90" />
              <span className="px-3 py-1 border border-[#10DFE6]/40 bg-[#10DFE6]/10 text-[#10DFE6] font-mono text-[10px] tracking-[0.25em] uppercase">
                DIGITAL MEMORY EXPERIENCE
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="space-y-3"
            >
              <p className="font-mono text-xs tracking-[0.3em] text-[#F78C28] uppercase">
                NOT JUST A STORY. A JOURNEY WE LIVED.
              </p>
              <h1 className="font-display leading-[0.86] tracking-tight">
                <span className="block text-[clamp(3.75rem,10.5vw,8.5rem)] text-white">
                  Hikayatul
                </span>
                <span className="block text-[clamp(3.75rem,10.5vw,8.5rem)] text-[#10DFE6] italic">
                  Kifaah
                </span>
              </h1>
              <p className="font-arabic text-2xl sm:text-3xl text-[#10DFE6]/80 pt-1" lang="ar">
                حِكَايَةُ كِفَاحٍ
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed"
            >
              Welcome inside, <strong className="text-white">{profile?.full_name ?? 'Traveller'}</strong>.
              This is a living digital world built to preserve the people, struggles, late nights,
              and unforgettable moments of the KIIFAH committee.
            </motion.p>

            {/* Distinctive Entrance CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/journey"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#10DFE6] hover:bg-white text-[#042A33] text-xs font-bold tracking-[0.22em] uppercase transition-all duration-300 shadow-[0_0_32px_rgba(16,223,230,0.28)] hover:scale-[1.02]"
              >
                <Compass size={16} />
                <span>ENTER THE JOURNEY</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>

              <a
                href="#worlds"
                className="inline-flex items-center gap-2 px-6 py-4 border border-white/25 hover:border-[#F78C28] text-white/85 hover:text-[#F78C28] text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <span>Explore Worlds</span>
              </a>

              {isContributor && !archiveMode && (
                <Link
                  to="/submit"
                  className="inline-flex items-center gap-2 px-5 py-4 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Upload size={14} />
                  <span>Add Memory</span>
                </Link>
              )}
            </motion.div>
          </div>

          {/* Right — Overlapping Layered Photographic Composition */}
          <div className="lg:col-span-5 relative hidden sm:block min-h-[420px]">
            {/* Primary tilted frame */}
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10 w-[82%] ml-auto aspect-[4/5] bg-[#004652] border-2 border-white/20 shadow-2xl overflow-hidden group"
            >
              <img
                src="/images/04-bts-preparation.jpg"
                alt="Behind the scenes committee preparation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042A33]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="font-mono text-[10px] text-[#10DFE6] uppercase tracking-widest block">01 · BEHIND THE SCENES</span>
                  <p className="font-display text-xl text-white">Before the Doors Opened</p>
                </div>
                <MapleLeafMotif variant="single" size="xs" opacity={0.85} />
              </div>
            </motion.div>

            {/* Overlapping secondary candid frame */}
            <motion.div
              initial={{ opacity: 0, x: -20, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: 3 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="absolute -bottom-6 left-0 z-20 w-[56%] aspect-[4/3] bg-[#042A33] border-2 border-[#10DFE6]/60 shadow-2xl overflow-hidden"
            >
              <img
                src="/images/06-candid-laughter.jpg"
                alt="Candid laughter between committee sessions"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042A33]/85 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-3 font-mono text-[9px] text-[#F78C28] uppercase tracking-widest">
                CANDID · UNSCRIPTED
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── 2. BRIGHT TURQUOISE KINETIC STRIP ────────────────────────────────── */}
      <div className="bg-[#10DFE6] text-[#042A33] py-3.5 overflow-hidden border-y border-[#042A33]/20 font-bold">
        <Marquee
          items={MARQUEE_ITEMS}
          speed={30}
          className="font-mono text-xs tracking-[0.28em] uppercase"
          separator="✦"
        />
      </div>

      {/* ─── 3. EXPLORE THE WORLDS — ASYMMETRIC PORTALS ───────────────────────── */}
      <section id="worlds" className="bg-[#042A33] text-white py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div>
              <span className="font-mono text-xs tracking-[0.28em] text-[#F78C28] uppercase block mb-2">
                INTERACTIVE EXHIBITION
              </span>
              <h2 className="font-display text-4xl sm:text-6xl leading-none">
                Choose Your <span className="italic text-[#10DFE6]">World</span>
              </h2>
            </div>
            <p className="text-sm text-white/65 max-w-md leading-relaxed">
              Every chapter, portrait, photograph, and milestone lives in its own space.
              Step into any world to relive the journey.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {WORLDS.map(world => (
              <Link
                key={world.to}
                to={world.to}
                className={`${world.span} group relative min-h-[340px] md:min-h-[400px] bg-[#004652] border border-white/15 hover:border-[#10DFE6] overflow-hidden flex flex-col justify-between p-7 md:p-9 transition-all duration-500`}
              >
                <img
                  src={world.image}
                  alt={world.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-75 group-hover:scale-105 transition-all duration-700"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-[#042A33]/45 to-[#042A33]/30"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className="font-mono text-xs tracking-[0.25em] uppercase px-2.5 py-1 bg-[#042A33]/80 border border-white/15"
                    style={{ color: world.accent }}
                  >
                    WORLD {world.num}
                  </span>
                  <span className="w-10 h-10 border border-white/25 group-hover:bg-[#10DFE6] group-hover:border-[#10DFE6] group-hover:text-[#042A33] flex items-center justify-center transition-all">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <div className="relative z-10 space-y-2 max-w-lg">
                  <p className="font-arabic text-xl text-[#10DFE6]/85" lang="ar">{world.arabic}</p>
                  <h3 className="font-display text-3xl md:text-5xl text-white group-hover:text-[#10DFE6] transition-colors">
                    {world.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{world.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. LAYERED PHOTOGRAPHIC COLLAGE — MOMENTS WE LIVED ───────────────── */}
      <section className="bg-[#F8F8F8] text-[#111D20] py-24 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs tracking-[0.25em] text-[#D9681E] uppercase block">
              VISUAL-FIRST ARCHIVE
            </span>
            <h2 className="font-display text-4xl sm:text-6xl leading-[0.95] text-[#042A33]">
              Photographs Hold What Words <span className="italic text-[#006071]">Forget</span>
            </h2>
            <p className="text-sm sm:text-base text-[#526266] leading-relaxed">
              No corporate summaries. Just raw documentary frames — late-night setups,
              spontaneous laughter, empty halls before dawn, and the hands that built everything.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/archive"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#042A33] hover:bg-[#006071] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Open Memory Archive</span>
                <ArrowUpRight size={15} />
              </Link>
              <Link
                to="/legacy"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#042A33]/30 hover:border-[#D9681E] text-[#042A33] hover:text-[#D9681E] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Sparkles size={14} />
                <span>The Legacy</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-center">
            <Link to="/archive" className="col-span-7 aspect-[4/3] overflow-hidden border-2 border-[#042A33] group relative">
              <img
                src="/images/02-team-working.jpg"
                alt="Team working together"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 bg-[#042A33]/85 text-[#10DFE6] font-mono text-[10px] px-2 py-0.5 uppercase">
                01 · Collective Effort
              </span>
            </Link>
            <Link to="/archive" className="col-span-5 aspect-[3/4] overflow-hidden border-2 border-[#042A33] group relative translate-y-6">
              <img
                src="/images/03-documentary-meeting.jpg"
                alt="Documentary committee meeting"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 bg-[#042A33]/85 text-[#F78C28] font-mono text-[10px] px-2 py-0.5 uppercase">
                02 · Late Nights
              </span>
            </Link>
            <Link to="/people" className="col-span-5 aspect-[3/4] overflow-hidden border-2 border-[#042A33] group relative -translate-y-4">
              <img
                src="/images/05-editorial-portrait.jpg"
                alt="Editorial portrait"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 bg-[#042A33]/85 text-white font-mono text-[10px] px-2 py-0.5 uppercase">
                03 · The Characters
              </span>
            </Link>
            <Link to="/journey" className="col-span-7 aspect-[4/3] overflow-hidden border-2 border-[#042A33] group relative">
              <img
                src="/images/09-stage-preparation.jpg"
                alt="Stage preparation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <span className="absolute bottom-3 left-3 bg-[#042A33]/85 text-[#10DFE6] font-mono text-[10px] px-2 py-0.5 uppercase">
                04 · Stage Ready
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── 5. CINEMATIC CLOSING STATEMENT ──────────────────────────────────── */}
      <section className="bg-[#006071] text-white py-24 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="grain-overlay" aria-hidden="true" />
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <MapleLeafMotif variant="single" size="md" floating opacity={0.85} className="mx-auto" />
          <p className="font-arabic text-3xl md:text-4xl text-[#10DFE6]" lang="ar">حِكَايَةُ كِفَاحٍ</p>
          <blockquote className="font-quote text-[clamp(1.75rem,4.5vw,3.25rem)] leading-tight italic text-white/95">
            "We came as a team. We struggled as one. And this journey will always be ours."
          </blockquote>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              to="/legacy"
              className="px-7 py-3.5 bg-[#10DFE6] text-[#042A33] hover:bg-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Enter The Legacy
            </Link>
            <Link
              to="/community"
              className="px-7 py-3.5 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Leave a Memory
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  )
}
