import { useState } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { useAuth } from '../contexts/AuthContext'
import { RevealSection } from '../components/editorial/RevealSection'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { Marquee } from '../components/ui/Marquee'
import { formatDate, archiveDate, categoryLabel } from '../lib/utils'
import {
  DEFAULT_SECTION_VISIBILITY,
  STAGE_LABELS,
  committeeWeek,
  daysRemaining,
  formatCountdown,
  type SectionKey,
} from '../lib/chronicle'
import {
  DEMO_PUBLISHED_JOURNAL,
  DEMO_PUBLISHED_ACTIVITIES,
  DEMO_MEMBERS,
  DEMO_SETTINGS,
  DEMO_ALBUMS,
  DEMO_PUBLISHED_TIMELINE,
} from '../lib/demoData'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ArrowRight, Calendar, MapPin, ChevronDown, Upload } from 'lucide-react'

const CHAPTERS: { key: SectionKey; num: string; title: string; to: string }[] = [
  { key: 'identity',  num: '01', title: 'Identity',  to: '/identity' },
  { key: 'people',    num: '02', title: 'People',    to: '/people' },
  { key: 'journey',   num: '03', title: 'Journey',   to: '/journey' },
  { key: 'journal',   num: '04', title: 'Journal',   to: '/journal' },
  { key: 'archive',   num: '05', title: 'Archive',   to: '/archive' },
  { key: 'community', num: '06', title: 'Community', to: '/community' },
]

const MARQUEE_ITEMS = [
  'حِكَايَةُ كِفَاحٍ',
  'NOT JUST A STORY · A JOURNEY WE LIVED',
  'HIKAYATUL KIFAAH',
  'INTERACTIVE MEMORY ARCHIVE',
  'COMMITTEE · 2026–2027',
  'ACTIVE MANDATE',
]

const MEMBER_COLORS = ['#006071', '#13293D', '#C85524', '#D9681E', '#004652', '#042A33']

export default function DashboardPage() {
  const { profile, settings, isDemoMode, isContributor } = useAuth()
  const st = settings ?? DEMO_SETTINGS
  const vis = st.section_visibility ?? DEFAULT_SECTION_VISIBILITY
  const stage = st.committee_stage ?? 'active'

  const journals = isDemoMode ? DEMO_PUBLISHED_JOURNAL : []
  const leadStory = journals[0]
  const supportingStories = journals.slice(1)
  const timeline = isDemoMode ? DEMO_PUBLISHED_TIMELINE : []
  const members = isDemoMode ? DEMO_MEMBERS : []
  const albums = isDemoMode ? DEMO_ALBUMS : []
  const activities = isDemoMode ? DEMO_PUBLISHED_ACTIVITIES : []

  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0)
  const [spotlightMemberIdx, setSpotlightMemberIdx] = useState(0)

  const selectedMilestone = timeline[activeTimelineIdx]
  const spotlightMember = members[spotlightMemberIdx]

  const week = committeeWeek(st.journey_start_date)
  const countdownDays = st.show_countdown && st.countdown_target_date
    ? daysRemaining(st.countdown_target_date)
    : null

  return (
    <AppShell>
      {/* ─── 1. IMMERSIVE HERO — DEEP FIELD JOURNAL COVER ─────────────────────── */}
      <section className="relative bg-[#042A33] text-white overflow-hidden" aria-label="Welcome hero">
        {/* Background texture layer */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-12 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url('/branding/backgrounds/bg1.png')` }}
          aria-hidden="true"
        />
        {/* Grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Maple leaf accent — right edge */}
        <div className="absolute right-0 top-0 h-full w-1/3 pointer-events-none opacity-5 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-16 top-1/4 w-96 h-96">
            <svg viewBox="0 0 100 100" fill="#10DFE6" className="w-full h-full">
              <path d="M50 2 L60 14 L74 8 L67 23 L82 20 L78 36 L93 38 L84 52 L98 60 L80 62 L84 76 L68 70 L63 85 L50 76 L37 85 L32 70 L16 76 L20 62 L2 60 L16 52 L7 38 L22 36 L18 20 L33 23 L26 8 L40 14 Z"/>
            </svg>
          </div>
        </div>

        {/* Floating maple leaf — editorial accent */}
        <div className="absolute right-6 md:right-16 top-16 pointer-events-none opacity-50" aria-hidden="true">
          <MapleLeafMotif variant="falling" size="xl" floating opacity={0.5} />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 pb-24 relative z-10">
          {/* Masthead bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 mb-12 text-white/60">
            <div className="flex items-center gap-3 archive-index">
              <span className="text-[#10DFE6]">HIKAYATUL KIFAAH</span>
              <span className="text-white/20">/</span>
              <span>FIELD JOURNAL</span>
              <span className="text-white/20">/</span>
              <span className="text-[#F2B84B]">WEEK {week > 0 ? String(week).padStart(2, '0') : '01'}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#10DFE6]/12 border border-[#10DFE6]/30 text-[#10DFE6] archive-index">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10DFE6] animate-pulse" />
                {STAGE_LABELS[stage]}
              </span>
              <span className="archive-index text-white/40 hidden sm:inline">{formatDate(st.updated_at)}</span>
            </div>
          </div>

          {/* Hero asymmetric spread */}
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            {/* Left — Display typography + identity */}
            <div className="lg:col-span-7 space-y-7">
              {/* Logo cluster */}
              <div className="flex flex-wrap items-center gap-4">
                <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-14 w-auto brightness-110 drop-shadow-lg" />
                <img src="/branding/khot-lajnah1.png" alt="حِكَايَةُ كِفَاحٍ" className="h-10 w-auto invert opacity-90 drop-shadow-sm" />
                <img src="/branding/kifaah-text.png" alt="Kifaah Text Effect" className="h-8 w-auto opacity-85 hidden sm:block" />
              </div>

              {/* Monumental display type */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-2"
              >
                <span className="archive-index text-[#F78C28] tracking-[0.28em] block">
                  NOT JUST A STORY · A JOURNEY WE LIVED
                </span>
                <h1 className="font-display leading-[0.88] tracking-tight">
                  <span className="block text-[clamp(3.5rem,10vw,7.5rem)] text-white">
                    Hikayatul
                  </span>
                  <span className="block text-[clamp(3.5rem,10vw,7.5rem)] text-[#10DFE6] italic">
                    Kifaah
                  </span>
                </h1>
                {/* Arabic identity beneath */}
                <p className="font-arabic text-2xl sm:text-3xl text-[#10DFE6]/75 mt-2" lang="ar">
                  حِكَايَةُ كِفَاحٍ
                </p>
              </motion.div>

              {/* Editorial statement */}
              <motion.blockquote
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-quote text-xl sm:text-2xl text-white/90 max-w-xl leading-snug italic border-l-2 border-[#F78C28] pl-5"
              >
                "Not just a story. A journey we lived — every late night, every quiet victory, every bond forged in struggle."
              </motion.blockquote>

              <p className="text-sm text-white/65 max-w-lg leading-relaxed">
                Welcome,{' '}
                <strong className="text-white font-medium">{profile?.full_name}</strong>
                . Step inside the living digital world of the KIIFAH committee — an interactive archive of our people, chapters, milestones, and shared memories.
              </p>

              {/* Distinctive ENTER THE JOURNEY interaction */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/journey"
                  className="group relative inline-flex items-center gap-3 px-7 py-3.5 bg-[#10DFE6] hover:bg-white text-[#042A33] text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:scale-[1.02] shadow-[0_0_24px_rgba(16,223,230,0.25)]"
                >
                  <span>ENTER THE JOURNEY</span>
                  <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#chronicle-journey"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 hover:border-[#10DFE6] text-white/85 hover:text-[#10DFE6] text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  <span>Explore Chapters</span>
                  <ChevronDown size={14} />
                </a>
                {isContributor && !st.archive_mode && (
                  <Link
                    to="/submit"
                    className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs font-bold tracking-wider uppercase transition-all"
                  >
                    <Upload size={14} />
                    <span>Submit Moment</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right — Exhibition frame */}
            <div className="lg:col-span-5 relative z-10">
              <div className="bg-[#006071]/30 border border-white/12 backdrop-blur-sm shadow-2xl">
                {/* Frame header */}
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-3">
                  <span className="archive-index text-[#10DFE6]">Live Exhibition Frame</span>
                  <span className="archive-index text-white/35">00 / Cover</span>
                </div>

                {/* Visual panel */}
                <div className="aspect-[4/3] relative overflow-hidden p-6 flex flex-col justify-between">
                  <img
                    src="/images/01-committee-gathering.jpg"
                    alt="KIIFAH committee gathering"
                    className="absolute inset-0 w-full h-full object-cover opacity-75"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-[#042A33]/40 to-[#042A33]/30" aria-hidden="true" />
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="archive-index text-white/80">KIIFAH · 2026–2027</span>
                    <MapleLeafMotif variant="single" size="sm" opacity={0.85} />
                  </div>
                  <div className="relative z-10 space-y-1">
                    <p className="font-arabic text-3xl text-[#10DFE6]">حِكَايَةُ كِفَاحٍ</p>
                    <p className="text-xs text-white/85">{st.hero_message || 'The story is still being written.'}</p>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-0 border-t border-white/10">
                  {[
                    { value: activities.length, label: 'Activities' },
                    { value: journals.length, label: 'Dispatches' },
                    { value: members.length, label: 'Cadre' },
                  ].map((stat, i) => (
                    <div key={stat.label} className={`py-4 text-center ${i > 0 ? 'border-l border-white/10' : ''}`}>
                      <p className="font-display text-2xl text-white">{stat.value}</p>
                      <p className="archive-index text-white/40 text-[9px] mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Countdown */}
                {countdownDays !== null && (
                  <div className="px-6 py-3 border-t border-white/10 flex items-center justify-between">
                    <span className="archive-index text-[#F2B84B]">{st.countdown_label}</span>
                    <span className="font-display text-xl text-white">{formatCountdown(countdownDays)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 animate-bounce" aria-hidden="true">
          <span className="archive-index text-[9px]">Scroll</span>
          <ChevronDown size={14} />
        </div>
      </section>

      {/* ─── TYPOGRAPHY MARQUEE STRIP ───────────────────────────────────────────── */}
      <div className="bg-[#006071] text-white py-3 overflow-hidden border-y border-[#004652]">
        <Marquee
          items={MARQUEE_ITEMS}
          speed={35}
          className="font-display text-sm italic text-white/90"
          itemClassName="px-4"
          separator="·"
        />
      </div>

      {/* ─── CHAPTER INDEX STRIP ─────────────────────────────────────────────────── */}
      <nav aria-label="Chronicle chapters" className="bg-[#F8F8F8] border-b border-[#DCE3E5] sticky top-14 z-30 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-2.5 flex items-center gap-6 whitespace-nowrap">
          {CHAPTERS.filter(c => vis[c.key] !== 'hidden').map(c => (
            <Link
              key={c.key}
              to={c.to}
              className="group inline-flex items-center gap-2 text-xs hover:text-[#006071] transition-colors text-[#526266]"
            >
              <span className="font-mono text-[9px] text-[#10DFE6]/70">{c.num}</span>
              <span className="font-medium group-hover:text-[#006071] transition-colors">{c.title}</span>
              <ChronicleStatus availability={vis[c.key]} compact />
            </Link>
          ))}
        </div>
      </nav>

      {/* ─── 2. JOURNEY IN PROGRESS ──────────────────────────────────────────────── */}
      {vis.journey !== 'hidden' && (
        <section id="chronicle-journey" className="bg-[#F8F8F8] py-20 md:py-28 border-b border-[#DCE3E5] relative overflow-hidden">
          {/* Large chapter number watermark */}
          <div className="chapter-number text-[#111D20] select-none" aria-hidden="true"
            style={{ top: '2rem', left: '1rem' }}>
            03
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12 relative z-10">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE3E5] pb-5">
              <div>
                <span className="archive-index text-[#006071] font-semibold">Chapter 03 · Interactive Timeline</span>
                <h2 className="font-display text-[clamp(2rem,6vw,4rem)] text-[#111D20] mt-1">
                  The Journey in Progress
                </h2>
              </div>
              <Link to="/journey" className="archive-index text-[#006071] hover:text-[#D9681E] inline-flex items-center gap-1.5 transition-colors">
                <span>Open Full Journey</span>
                <ArrowUpRight size={14} />
              </Link>
            </RevealSection>

            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Timeline selector */}
              <div className="lg:col-span-5 space-y-1.5">
                {timeline.map((item, idx) => {
                  const active = idx === activeTimelineIdx
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTimelineIdx(idx)}
                      className={`w-full text-left p-4 border-l-2 transition-all flex items-start justify-between gap-4 ${
                        active
                          ? 'border-[#006071] bg-white shadow-sm'
                          : 'border-[#DCE3E5] hover:border-[#006071]/40 hover:bg-white/70'
                      }`}
                    >
                      <div className="space-y-1">
                        <span className="archive-index text-[#526266] block">
                          {archiveDate(item.event_date)} · {item.phase_label}
                        </span>
                        <h3 className={`font-display text-2xl ${active ? 'text-[#006071]' : 'text-[#111D20]'}`}>
                          {item.title}
                        </h3>
                      </div>
                      <ArrowRight
                        size={16}
                        className={`mt-2 shrink-0 transition-transform ${
                          active ? 'text-[#006071] translate-x-1' : 'text-[#526266]/30'
                        }`}
                      />
                    </button>
                  )
                })}
                <p className="archive-index text-[#526266]/60 pt-2 pl-4">
                  + Future chapters unlock as the committee advances
                </p>
              </div>

              {/* Live milestone inspector */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {selectedMilestone && (
                    <motion.div
                      key={selectedMilestone.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="bg-[#006071] text-white p-8 md:p-12 space-y-6 relative overflow-hidden"
                    >
                      {/* Background maple */}
                      <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none" aria-hidden="true">
                        <MapleLeafMotif variant="single" size="xl" opacity={0.5} />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
                        <span className="archive-index text-[#10DFE6]">{selectedMilestone.phase_label}</span>
                        <span className="archive-index text-white/55">{formatDate(selectedMilestone.event_date)}</span>
                      </div>

                      <h3 className="font-display text-[clamp(1.75rem,4vw,3.5rem)] leading-tight">
                        {selectedMilestone.title}
                      </h3>

                      <p className="text-white/80 leading-relaxed max-w-xl">
                        {selectedMilestone.description}
                      </p>

                      {selectedMilestone.activity && (
                        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-4 text-xs text-white/65">
                            <span className="flex items-center gap-1.5">
                              <Calendar size={13} className="text-[#10DFE6]" />
                              {formatDate(selectedMilestone.activity.activity_date)}
                            </span>
                            {selectedMilestone.activity.location && (
                              <span className="flex items-center gap-1.5">
                                <MapPin size={13} className="text-[#F78C28]" />
                                {selectedMilestone.activity.location}
                              </span>
                            )}
                          </div>
                          <Link
                            to={`/journey/${selectedMilestone.activity.slug}`}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#10DFE6] hover:bg-white text-[#042A33] text-xs font-bold uppercase tracking-wider transition-colors"
                          >
                            <span>Inspect Activity</span>
                            <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 3. FEATURED JOURNAL — EDITORIAL MAGAZINE SPREAD ──────────────────── */}
      {vis.journal !== 'hidden' && leadStory && (
        <section className="bg-[#F4EFE6] py-20 md:py-28 border-b border-[#DCE3E5] relative overflow-hidden paper-texture">
          {/* Chapter number */}
          <div className="chapter-number text-[#C85524]" aria-hidden="true"
            style={{ top: '2rem', right: '1rem' }}>
            04
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12 relative z-10">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111D20]/12 pb-5">
              <div>
                <span className="archive-index text-[#C85524]">Chapter 04 · Editorial Publication</span>
                <h2 className="font-display text-[clamp(2rem,6vw,4rem)] text-[#111D20] mt-1">
                  Dispatches &amp; Field Stories
                </h2>
              </div>
              <Link to="/journal" className="archive-index text-[#006071] hover:text-[#C85524] inline-flex items-center gap-1.5 transition-colors">
                <span>Read All Dispatches</span>
                <ArrowUpRight size={14} />
              </Link>
            </RevealSection>

            {/* Magazine spread layout */}
            <div className="grid lg:grid-cols-12 gap-10 items-stretch">
              {/* Cover story — dominant left */}
              <article className="lg:col-span-7 bg-white border border-[#111D20]/10 p-8 md:p-12 flex flex-col justify-between space-y-6 relative">
                {/* Tape decoration */}
                <div
                  className="absolute -top-3 left-8 w-16 h-5 opacity-60 rotate-[-1.5deg]"
                  style={{ background: 'rgba(242,184,75,0.5)' }}
                  aria-hidden="true"
                />

                <div className="space-y-5">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="archive-index px-2.5 py-1 bg-[#C85524] text-white">Cover Dispatch</span>
                    <span className="archive-index text-[#526266]">{categoryLabel(leadStory.category)}</span>
                    <span className="archive-index text-[#526266]">· {archiveDate(leadStory.entry_date)}</span>
                  </div>

                  <h3 className="font-display text-[clamp(1.75rem,4vw,3rem)] text-[#111D20] leading-[1.05]">
                    <Link to={`/journal/${leadStory.slug}`} className="hover:text-[#006071] transition-colors">
                      {leadStory.title}
                    </Link>
                  </h3>

                  {leadStory.cover_media?.signed_url && (
                    <div className="aspect-[16/9] overflow-hidden border border-[#111D20]/10">
                      <img
                        src={leadStory.cover_media.signed_url}
                        alt={leadStory.cover_media.alt_text || leadStory.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  )}

                  {/* Drop cap excerpt */}
                  <p className="text-[#526266] text-base leading-relaxed
                    [&::first-letter]:font-display [&::first-letter]:text-5xl [&::first-letter]:float-left
                    [&::first-letter]:mr-2 [&::first-letter]:leading-none [&::first-letter]:text-[#C85524]">
                    {leadStory.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#DCE3E5] flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {leadStory.tags.map(t => (
                      <span key={t} className="archive-index text-[#526266] bg-[#F4EFE6] px-2 py-1">#{t}</span>
                    ))}
                  </div>
                  <Link
                    to={`/journal/${leadStory.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#006071] hover:text-[#C85524] transition-colors"
                  >
                    Read Story <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>

              {/* Supporting stories — stacked right */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                {supportingStories.map((s, idx) => (
                  <article
                    key={s.id}
                    className="flex-1 bg-white/70 hover:bg-white border border-[#111D20]/10 p-6 flex flex-col justify-between transition-all group hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between archive-index text-[#526266]">
                        <span className="text-[#006071]">Note 0{idx + 2} · {categoryLabel(s.category)}</span>
                        <span>{archiveDate(s.entry_date)}</span>
                      </div>
                      <h4 className="font-display text-2xl text-[#111D20] group-hover:text-[#006071] transition-colors">
                        <Link to={`/journal/${s.slug}`}>{s.title}</Link>
                      </h4>
                      <p className="text-sm text-[#526266] leading-relaxed line-clamp-2">{s.excerpt}</p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#DCE3E5] flex justify-between items-center text-xs">
                      <span className="text-[#526266]">{formatDate(s.entry_date)}</span>
                      <Link to={`/journal/${s.slug}`} className="font-semibold text-[#C85524] inline-flex items-center gap-1">
                        Open <ArrowUpRight size={12} />
                      </Link>
                    </div>
                  </article>
                ))}
                <div className="p-5 border border-dashed border-[#111D20]/15 text-center">
                  <p className="archive-index text-[#526266]/70">The story is still being written — more dispatches ahead</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 4. PEOPLE SPOTLIGHT ─────────────────────────────────────────────────── */}
      {vis.people !== 'hidden' && members.length > 0 && (
        <section className="bg-[#E3F5F7] py-20 md:py-28 border-b border-[#DCE3E5] relative overflow-hidden">
          <div className="chapter-number text-[#006071]" aria-hidden="true"
            style={{ top: '2rem', left: '1rem' }}>
            02
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12 relative z-10">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 border-b border-[#006071]/15 pb-5">
              <div>
                <span className="archive-index text-[#006071]">Chapter 02 · Committee Cadre</span>
                <h2 className="font-display text-[clamp(2rem,6vw,4rem)] text-[#111D20] mt-1">
                  The People Behind the Striving
                </h2>
              </div>
              <Link to="/people" className="archive-index text-[#006071] hover:text-[#042A33] inline-flex items-center gap-1.5 transition-colors">
                <span>Full Committee Directory</span>
                <ArrowUpRight size={14} />
              </Link>
            </RevealSection>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Roster list */}
              <div className="lg:col-span-6 divide-y divide-[#006071]/12 border-y border-[#006071]/12">
                {members.map((m, idx) => {
                  const active = idx === spotlightMemberIdx
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onMouseEnter={() => setSpotlightMemberIdx(idx)}
                      onClick={() => setSpotlightMemberIdx(idx)}
                      className={`w-full text-left py-4 px-4 flex items-center justify-between gap-4 transition-all ${
                        active ? 'bg-white shadow-sm' : 'hover:bg-white/50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="archive-index text-[#006071]/50 w-6">{String(idx + 1).padStart(2, '0')}</span>
                        <div>
                          <p className={`font-display text-2xl transition-colors ${active ? 'text-[#006071]' : 'text-[#111D20]'}`}>
                            {m.full_name}
                          </p>
                          <p className="text-xs text-[#526266]">{m.role_title}</p>
                        </div>
                      </div>
                      <span className="archive-index text-[#006071]/60 hidden sm:inline text-right leading-tight max-w-[120px]">
                        {m.divisions?.[0]?.name.replace('[DEMO] ', '')}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Spotlight frame */}
              <div className="lg:col-span-6">
                <AnimatePresence mode="wait">
                  {spotlightMember && (
                    <motion.div
                      key={spotlightMember.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                      className="bg-white border border-[#006071]/15 p-8 space-y-5 relative"
                    >
                      {/* Tape accent */}
                      <div
                        className="absolute -top-2.5 left-6 w-14 h-4 opacity-50 rotate-[-1deg]"
                        style={{ background: 'rgba(16,223,230,0.5)' }}
                        aria-hidden="true"
                      />

                      <div className="flex items-start justify-between gap-4">
                        {/* Portrait or Avatar initial */}
                        {spotlightMember.portrait_media?.signed_url ? (
                          <img
                            src={spotlightMember.portrait_media.signed_url}
                            alt={spotlightMember.full_name}
                            className="w-20 h-20 object-cover object-top border border-[#006071]/20 shrink-0"
                            loading="lazy"
                          />
                        ) : (
                          <div
                            className="w-20 h-20 flex items-center justify-center font-display text-4xl text-white shrink-0"
                            style={{ backgroundColor: MEMBER_COLORS[spotlightMemberIdx % MEMBER_COLORS.length] }}
                          >
                            {spotlightMember.full_name.replace('[DEMO] ', '')[0]}
                          </div>
                        )}
                        <div className="text-right">
                          {spotlightMember.arabic_name && (
                            <p className="font-arabic text-2xl text-[#006071]">{spotlightMember.arabic_name}</p>
                          )}
                          <span className="archive-index text-[#526266]">{spotlightMember.role_title}</span>
                        </div>
                      </div>

                      {spotlightMember.quote && (
                        <blockquote className="font-quote text-xl md:text-2xl text-[#111D20] italic leading-snug border-l-2 border-[#F78C28] pl-5">
                          "{spotlightMember.quote}"
                        </blockquote>
                      )}

                      <p className="text-sm text-[#526266] leading-relaxed">{spotlightMember.bio}</p>

                      <div className="pt-4 border-t border-[#DCE3E5] flex items-center justify-between">
                        <span className="archive-index text-[#006071]">
                          {spotlightMember.divisions?.map(d => d.name.replace('[DEMO] ', '')).join(' · ')}
                        </span>
                        <Link
                          to={`/people/${spotlightMember.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#006071] hover:text-[#D9681E] transition-colors"
                        >
                          Open Dossier <ArrowUpRight size={13} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 5. DOCUMENTARY FILMSTRIP — ARCHIVE ──────────────────────────────────── */}
      {vis.archive !== 'hidden' && (
        <section className="bg-[#042A33] text-white py-20 md:py-28 overflow-hidden relative">
          <div className="grain-overlay" aria-hidden="true" />

          <div className="chapter-number text-white" aria-hidden="true"
            style={{ top: '2rem', right: '1rem' }}>
            05
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-10 relative z-10">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-5">
              <div>
                <span className="archive-index text-[#10DFE6]">Chapter 05 · Visual Archive</span>
                <h2 className="font-display text-[clamp(2rem,6vw,4rem)] text-white mt-1">
                  Moments on Film
                </h2>
              </div>
              <Link to="/archive" className="archive-index text-[#10DFE6] hover:text-white inline-flex items-center gap-1.5 transition-colors">
                <span>Enter Private Archive</span>
                <ArrowUpRight size={14} />
              </Link>
            </RevealSection>

            {/* Filmstrip scroll */}
            <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar">
              {albums.map((alb, i) => (
                <Link
                  key={alb.id}
                  to={`/archive/${alb.slug}`}
                  className="snap-start shrink-0 w-[82vw] sm:w-[400px] group border border-white/12 hover:border-[#10DFE6]/60 transition-all p-4 space-y-4 bg-[#004652]/40 hover:bg-[#004652]/60"
                >
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <img
                      src={alb.cover_media?.signed_url || '/images/02-team-working.jpg'}
                      alt={alb.cover_media?.alt_text || alb.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 group-hover:opacity-75 transition-all duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-[#042A33]/35 to-transparent" aria-hidden="true" />
                    {/* Film grain overlay */}
                    <div className="grain-overlay grain-light" aria-hidden="true" />
                    <div className="relative z-10 p-5 h-full flex flex-col justify-between">
                      <div className="flex justify-between items-center">
                        <span className="archive-index text-[#10DFE6]">Roll 0{i + 1}</span>
                        <span className="archive-index text-white/40">{archiveDate(alb.album_date)}</span>
                      </div>
                      <h3 className="font-display text-2xl text-white group-hover:text-[#10DFE6] transition-colors">
                        {alb.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span className="line-clamp-1">{alb.description}</span>
                    <ArrowUpRight size={14} className="shrink-0 text-[#10DFE6]" />
                  </div>
                </Link>
              ))}

              {/* Developing card */}
              <div className="snap-start shrink-0 w-[72vw] sm:w-[300px] border border-dashed border-white/18 p-6 flex flex-col justify-center items-center text-center space-y-3">
                <MapleLeafMotif variant="single" size="md" opacity={0.5} />
                <p className="font-display text-xl text-white/70">More rolls developing</p>
                <p className="text-xs text-white/40 max-w-xs">Contributors are actively uploading new photographs and behind-the-scenes clips.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 6. EMOTIONAL CLOSING ───────────────────────────────────────────────── */}
      <section className="bg-[#006071] text-white py-24 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="grain-overlay" aria-hidden="true" />

        {/* Large maple silhouette */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none" aria-hidden="true">
          <svg width="600" height="600" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 2 L60 14 L74 8 L67 23 L82 20 L78 36 L93 38 L84 52 L98 60 L80 62 L84 76 L68 70 L63 85 L50 76 L37 85 L32 70 L16 76 L20 62 L2 60 L16 52 L7 38 L22 36 L18 20 L33 23 L26 8 L40 14 Z"/>
          </svg>
        </div>

        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <MapleLeafMotif variant="single" size="md" floating opacity={0.85} className="mx-auto" />
          <p className="font-arabic text-3xl md:text-4xl text-[#10DFE6]">حِكَايَةُ كِفَاحٍ</p>
          <blockquote className="font-quote text-[clamp(1.75rem,5vw,3.5rem)] leading-tight italic text-white/95 max-w-2xl mx-auto">
            "Every struggle leaves something behind."
          </blockquote>
          <p className="text-sm text-white/65 max-w-lg mx-auto leading-relaxed">
            The KIIFAH committee is still on its journey. This chronicle grows with every gathering, every late night, and every shared story.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              to="/identity/manifesto"
              className="px-6 py-3 border border-white/25 hover:border-[#10DFE6] hover:text-[#10DFE6] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Read the Manifesto
            </Link>
            <Link
              to="/community"
              className="px-6 py-3 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Sign the Guestbook
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  )
}
