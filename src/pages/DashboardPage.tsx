import { useState } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { useAuth } from '../contexts/AuthContext'
import { ChronicleIntro } from '../components/editorial/ChronicleIntro'
import { RevealSection } from '../components/editorial/RevealSection'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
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
      <ChronicleIntro />

      {/* ─── 1. IMMERSIVE ASYMMETRIC HERO (DEEP TURQUOISE + ABYSS) ────────────── */}
      <section className="relative bg-gradient-to-br from-[#006071] via-[#004652] to-[#042A33] text-white overflow-hidden">
        {/* Authentic branding texture */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url('/branding/backgrounds/bg1.png')` }}
          aria-hidden="true"
        />

        {/* Subtle Maple Leaf Accent */}
        <div className="absolute right-6 md:right-16 top-16 pointer-events-none opacity-60">
          <MapleLeafMotif variant="falling" size="xl" floating opacity={0.55} />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-20 relative z-10">
          {/* Masthead Telemetry Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 mb-10 text-white/70">
            <div className="flex items-center gap-3 archive-index">
              <span className="text-[#10DFE6] font-semibold">HIKAYATUL KIFAAH</span>
              <span className="text-white/25">/</span>
              <span>EDITION 01</span>
              <span className="text-white/25">/</span>
              <span className="text-[#F2B84B]">WEEK {week > 0 ? String(week).padStart(2, '0') : '01'}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#10DFE6]/15 border border-[#10DFE6]/35 text-[#10DFE6] archive-index">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10DFE6] animate-pulse" />
                {STAGE_LABELS[stage]}
              </span>
              <span className="archive-index text-white/50 hidden sm:inline">{formatDate(st.updated_at)}</span>
            </div>
          </div>

          {/* Asymmetric Layered Spread */}
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-14 w-auto brightness-110 drop-shadow-md" />
                <img src="/branding/khot-lajnah1.png" alt="حِكَايَةُ كِفَاحٍ" className="h-10 w-auto invert opacity-95 drop-shadow-sm" />
                <img src="/branding/kifaah-text.png" alt="Kifaah Text Effect" className="h-8 w-auto object-contain opacity-90 hidden sm:block" />
              </div>

              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tight">
                Hikayatul{' '}
                <span className="italic font-display text-[#10DFE6] block sm:inline">Kifaah</span>
              </h1>

              <blockquote className="font-quote text-2xl sm:text-3xl text-white/90 max-w-xl leading-snug italic tracking-wide">
                “Every struggle has a story worth remembering.”
              </blockquote>

              <p className="text-sm text-white/65 max-w-lg leading-relaxed">
                Welcome, <strong className="text-white font-medium">{profile?.full_name}</strong>. This is the living digital exhibition of the KIIFAH committee — documenting moments as they happen, before they become memory.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#chronicle-journey"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#10DFE6] hover:bg-white text-[#042A33] text-xs font-bold tracking-wider uppercase transition-colors"
                >
                  <span>Explore the Chronicle</span>
                  <ChevronDown size={14} />
                </a>
                {isContributor && !st.archive_mode && (
                  <Link
                    to="/submit"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs font-bold tracking-wider uppercase transition-colors"
                  >
                    <Upload size={14} />
                    <span>Submit a Moment</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Overlapping Documentary Frame */}
            <div className="lg:col-span-5 relative">
              <div className="bg-[#042A33] border border-white/15 p-6 space-y-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="archive-index text-[#10DFE6]">LIVE EXHIBITION FRAME</span>
                  <span className="archive-index text-white/40">00 / COVER</span>
                </div>

                <div className="aspect-[4/3] bg-[#004652] border border-white/10 p-6 flex flex-col justify-between relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
                    style={{ backgroundImage: `url('/branding/backgrounds/bg2.png')` }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="archive-index text-white/60">KIIFAH · 2026–2027</span>
                    <MapleLeafMotif variant="single" size="sm" opacity={0.8} />
                  </div>
                  <div className="relative z-10 space-y-1">
                    <p className="font-arabic text-3xl text-[#10DFE6]">حِكَايَةُ كِفَاحٍ</p>
                    <p className="text-xs text-white/75">
                      {st.hero_message || 'The story is still being written.'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-1 text-center border-t border-white/10">
                  <div className="pt-3">
                    <p className="font-display text-2xl text-white">{activities.length}</p>
                    <p className="archive-index text-white/45 text-[9px]">ACTIVITIES</p>
                  </div>
                  <div className="pt-3 border-x border-white/10">
                    <p className="font-display text-2xl text-white">{journals.length}</p>
                    <p className="archive-index text-white/45 text-[9px]">DISPATCHES</p>
                  </div>
                  <div className="pt-3">
                    <p className="font-display text-2xl text-white">{members.length}</p>
                    <p className="archive-index text-white/45 text-[9px]">CADRE</p>
                  </div>
                </div>

                {countdownDays !== null && (
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="archive-index text-[#F2B84B]">{st.countdown_label}</span>
                    <span className="font-display text-xl text-white">{formatCountdown(countdownDays)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHAPTER INDEX STRIP ─────────────────────────────────────────────── */}
      <nav aria-label="Chronicle chapters" className="bg-[#042A33] text-white border-y border-white/10 sticky top-14 z-30 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-3 flex items-center gap-7 whitespace-nowrap">
          {CHAPTERS.filter(c => vis[c.key] !== 'hidden').map(c => (
            <Link
              key={c.key}
              to={c.to}
              className="group inline-flex items-center gap-2 text-xs hover:text-[#10DFE6] transition-colors"
            >
              <span className="font-mono text-[10px] text-[#10DFE6]/70">{c.num}</span>
              <span className="font-medium text-white/85 group-hover:text-white">{c.title}</span>
              <ChronicleStatus availability={vis[c.key]} compact />
            </Link>
          ))}
        </div>
      </nav>

      {/* ─── 2. INTERACTIVE JOURNEY IN PROGRESS (OFF-WHITE #F8F8F8) ───────────── */}
      {vis.journey !== 'hidden' && (
        <section id="chronicle-journey" className="bg-[#F8F8F8] py-20 md:py-28 border-b border-[#DCE3E5]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE3E5] pb-5">
              <div>
                <span className="archive-index text-[#006071] font-semibold">CHAPTER 03 · INTERACTIVE TIMELINE</span>
                <h2 className="font-display text-4xl md:text-6xl text-[#111D20] mt-1">
                  The Journey in Progress
                </h2>
              </div>
              <Link
                to="/journey"
                className="archive-index text-[#006071] hover:text-[#D9681E] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Open Full Journey</span>
                <ArrowUpRight size={14} />
              </Link>
            </RevealSection>

            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Interactive Chapter Markers */}
              <div className="lg:col-span-5 space-y-2">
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
                          : 'border-[#DCE3E5] hover:border-[#006071]/50 hover:bg-white/60'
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
                          active ? 'text-[#006071] translate-x-1' : 'text-[#526266]/40'
                        }`}
                      />
                    </button>
                  )
                })}
                <p className="archive-index text-[#526266]/70 pt-3 pl-4">
                  + Future chapters will unlock as the committee advances
                </p>
              </div>

              {/* Live Milestone Inspector */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {selectedMilestone && (
                    <motion.div
                      key={selectedMilestone.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="bg-[#006071] text-white p-8 md:p-12 space-y-6 relative overflow-hidden"
                    >
                      <div className="absolute -right-6 -bottom-6 opacity-15 pointer-events-none">
                        <MapleLeafMotif variant="single" size="xl" opacity={0.5} />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
                        <span className="archive-index text-[#10DFE6]">{selectedMilestone.phase_label}</span>
                        <span className="archive-index text-white/60">{formatDate(selectedMilestone.event_date)}</span>
                      </div>

                      <h3 className="font-display text-3xl md:text-5xl leading-tight">
                        {selectedMilestone.title}
                      </h3>

                      <p className="text-white/80 text-base leading-relaxed max-w-xl">
                        {selectedMilestone.description}
                      </p>

                      {selectedMilestone.activity && (
                        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-4 text-xs text-white/70">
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

      {/* ─── 3. FEATURED JOURNAL — WARM CREAM MOOD (#F4EFE6) ──────────────────── */}
      {vis.journal !== 'hidden' && leadStory && (
        <section className="bg-[#F4EFE6] py-20 md:py-28 border-b border-[#DCE3E5]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111D20]/15 pb-5">
              <div>
                <span className="archive-index text-[#C85524] font-semibold">CHAPTER 04 · EDITORIAL PUBLICATION</span>
                <h2 className="font-display text-4xl md:text-6xl text-[#111D20] mt-1">
                  Dispatches & Field Stories
                </h2>
              </div>
              <Link
                to="/journal"
                className="archive-index text-[#006071] hover:text-[#C85524] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Read All Dispatches</span>
                <ArrowUpRight size={14} />
              </Link>
            </RevealSection>

            {/* Monumental Magazine Spread */}
            <div className="grid lg:grid-cols-12 gap-10 items-stretch">
              <article className="lg:col-span-7 bg-white border border-[#111D20]/10 p-8 md:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="archive-index px-2.5 py-1 bg-[#C85524] text-white">COVER DISPATCH</span>
                    <span className="archive-index text-[#526266]">{categoryLabel(leadStory.category)}</span>
                    <span className="archive-index text-[#526266]">· {archiveDate(leadStory.entry_date)}</span>
                  </div>

                  <h3 className="font-display text-4xl md:text-5xl text-[#111D20] leading-[1.03]">
                    <Link to={`/journal/${leadStory.slug}`} className="hover:text-[#006071] transition-colors">
                      {leadStory.title}
                    </Link>
                  </h3>

                  <p className="text-[#526266] text-base leading-relaxed first-letter:font-display first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[#C85524]">
                    {leadStory.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#DCE3E5] flex items-center justify-between">
                  <div className="flex gap-2">
                    {leadStory.tags.map(t => (
                      <span key={t} className="archive-index text-[#526266] bg-[#F4EFE6] px-2 py-1">#{t}</span>
                    ))}
                  </div>
                  <Link
                    to={`/journal/${leadStory.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#006071] hover:text-[#C85524] transition-colors"
                  >
                    <span>Read Story</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>

              {/* Supporting Stories Stacked */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {supportingStories.map((s, idx) => (
                  <article
                    key={s.id}
                    className="flex-1 bg-white/80 hover:bg-white border border-[#111D20]/10 p-6 md:p-8 flex flex-col justify-between transition-colors group"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between archive-index text-[#526266]">
                        <span className="text-[#006071]">NOTE 0{idx + 2} · {categoryLabel(s.category)}</span>
                        <span>{archiveDate(s.entry_date)}</span>
                      </div>
                      <h4 className="font-display text-2xl md:text-3xl text-[#111D20] group-hover:text-[#006071] transition-colors">
                        <Link to={`/journal/${s.slug}`}>{s.title}</Link>
                      </h4>
                      <p className="text-sm text-[#526266] leading-relaxed">{s.excerpt}</p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#DCE3E5] flex justify-between items-center text-xs">
                      <span className="text-[#526266]">{formatDate(s.entry_date)}</span>
                      <Link to={`/journal/${s.slug}`} className="font-semibold text-[#C85524] inline-flex items-center gap-1">
                        Open <ArrowUpRight size={12} />
                      </Link>
                    </div>
                  </article>
                ))}
                <div className="p-5 border border-dashed border-[#111D20]/20 text-center">
                  <p className="archive-index text-[#526266]">The story is still being written — more dispatches ahead</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 4. PEOPLE SPOTLIGHT — PALE AQUA MOOD (#E3F5F7) ──────────────────── */}
      {vis.people !== 'hidden' && members.length > 0 && (
        <section className="bg-[#E3F5F7] py-20 md:py-28 border-b border-[#DCE3E5]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 border-b border-[#006071]/20 pb-5">
              <div>
                <span className="archive-index text-[#006071] font-semibold">CHAPTER 02 · COMMITTEE CADRE</span>
                <h2 className="font-display text-4xl md:text-6xl text-[#111D20] mt-1">
                  The People Behind the Striving
                </h2>
              </div>
              <Link
                to="/people"
                className="archive-index text-[#006071] hover:text-[#042A33] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Full Committee Directory</span>
                <ArrowUpRight size={14} />
              </Link>
            </RevealSection>

            <div className="grid lg:grid-cols-12 gap-8 items-center">
              {/* Interactive Roster List */}
              <div className="lg:col-span-6 divide-y divide-[#006071]/15 border-y border-[#006071]/15">
                {members.map((m, idx) => {
                  const active = idx === spotlightMemberIdx
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onMouseEnter={() => setSpotlightMemberIdx(idx)}
                      onClick={() => setSpotlightMemberIdx(idx)}
                      className={`w-full text-left py-4 px-4 flex items-center justify-between gap-4 transition-colors ${
                        active ? 'bg-white' : 'hover:bg-white/50'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="archive-index text-[#006071]/60">0{idx + 1}</span>
                        <div>
                          <p className={`font-display text-2xl ${active ? 'text-[#006071]' : 'text-[#111D20]'}`}>
                            {m.full_name}
                          </p>
                          <p className="text-xs text-[#526266]">{m.role_title}</p>
                        </div>
                      </div>
                      <span className="archive-index text-[#006071] hidden sm:inline">
                        {m.divisions?.[0]?.name.replace('[DEMO] ', '')}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Live Spotlight Frame */}
              <div className="lg:col-span-6">
                {spotlightMember && (
                  <div className="bg-white border border-[#006071]/20 p-8 md:p-10 space-y-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-20 h-20 bg-[#006071] text-white flex items-center justify-center font-display text-4xl">
                        {spotlightMember.full_name.replace('[DEMO] ', '')[0]}
                      </div>
                      <div className="text-right">
                        {spotlightMember.arabic_name && (
                          <p className="font-arabic text-2xl text-[#006071]">{spotlightMember.arabic_name}</p>
                        )}
                        <span className="archive-index text-[#526266]">{spotlightMember.role_title}</span>
                      </div>
                    </div>

                    {spotlightMember.quote && (
                      <blockquote className="font-quote text-2xl md:text-3xl text-[#111D20] italic leading-snug border-l-2 border-[#F78C28] pl-5">
                        “{spotlightMember.quote}”
                      </blockquote>
                    )}

                    <p className="text-sm text-[#526266] leading-relaxed">{spotlightMember.bio}</p>

                    <div className="pt-4 border-t border-[#DCE3E5] flex items-center justify-between">
                      <span className="archive-index text-[#006071]">
                        {spotlightMember.divisions?.map(d => d.name.replace('[DEMO] ', '')).join(' · ')}
                      </span>
                      <Link
                        to={`/people/${spotlightMember.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#006071] hover:underline"
                      >
                        <span>Open Dossier</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 5. HORIZONTAL DOCUMENTARY FILMSTRIP — ABYSSAL TEAL (#042A33) ────── */}
      {vis.archive !== 'hidden' && (
        <section className="bg-[#042A33] text-white py-20 md:py-28 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-10">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <span className="archive-index text-[#10DFE6]">CHAPTER 05 · VISUAL ARCHIVE</span>
                <h2 className="font-display text-4xl md:text-6xl text-white mt-1">
                  Moments on Film
                </h2>
              </div>
              <Link
                to="/archive"
                className="archive-index text-[#10DFE6] hover:text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Enter Private Archive</span>
                <ArrowUpRight size={14} />
              </Link>
            </RevealSection>

            {/* Horizontal Scrollable Filmstrip */}
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar">
              {albums.map((alb, i) => (
                <Link
                  key={alb.id}
                  to={`/archive/${alb.slug}`}
                  className="snap-start shrink-0 w-[82vw] sm:w-[420px] group bg-[#004652]/50 border border-white/15 hover:border-[#10DFE6] transition-colors p-4 space-y-4"
                >
                  <div className="aspect-[16/10] bg-[#006071]/40 border border-white/10 p-5 flex flex-col justify-between relative overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:scale-105 transition-transform duration-700"
                      style={{ backgroundImage: `url('/branding/backgrounds/bg3.png')` }}
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex justify-between items-center">
                      <span className="archive-index text-[#10DFE6]">ROLL 0{i + 1}</span>
                      <span className="archive-index text-white/50">{archiveDate(alb.album_date)}</span>
                    </div>
                    <div className="relative z-10">
                      <h3 className="font-display text-2xl text-white group-hover:text-[#10DFE6] transition-colors">
                        {alb.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/70">
                    <span className="line-clamp-1">{alb.description}</span>
                    <ArrowUpRight size={14} className="shrink-0 text-[#10DFE6]" />
                  </div>
                </Link>
              ))}

              {/* Ongoing Reel Card */}
              <div className="snap-start shrink-0 w-[82vw] sm:w-[340px] border border-dashed border-white/20 p-6 flex flex-col justify-center items-center text-center space-y-3">
                <MapleLeafMotif variant="single" size="md" opacity={0.6} />
                <p className="font-display text-2xl text-white/80">More rolls developing</p>
                <p className="text-xs text-white/50 max-w-xs">
                  Contributors are actively uploading new photographs and behind-the-scenes clips.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ─── 6. EMOTIONAL CLOSING SECTION ─────────────────────────────────────── */}
      <section className="bg-[#006071] text-white py-24 px-6 md:px-12 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          <MapleLeafMotif variant="single" size="md" floating opacity={0.85} className="mx-auto" />
          <p className="font-arabic text-3xl md:text-4xl text-[#10DFE6]">حِكَايَةُ كِفَاحٍ</p>
          <blockquote className="font-quote text-3xl md:text-5xl leading-tight italic text-white/95 max-w-2xl mx-auto">
            “Every struggle leaves something behind.”
          </blockquote>
          <p className="text-sm text-white/75 max-w-lg mx-auto leading-relaxed">
            The KIIFAH committee is still on its journey. This chronicle grows with every gathering, every late night, and every shared story.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              to="/identity/manifesto"
              className="px-5 py-2.5 border border-white/30 hover:border-[#10DFE6] hover:text-[#10DFE6] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Read the Manifesto
            </Link>
            <Link
              to="/community"
              className="px-5 py-2.5 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Sign the Guestbook
            </Link>
          </div>
        </div>
      </section>
    </AppShell>
  )
}
