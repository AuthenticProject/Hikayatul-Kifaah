import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppShell } from '../components/layout/AppShell'
import { ActivityCard } from '../components/editorial/ActivityCard'
import { TimelineItem } from '../components/editorial/TimelineItem'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ReadingProgressBar } from '../components/ui/ReadingProgressBar'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { useActivities, useTimelineEvents } from '../lib/useChronicleData'
import { formatDate, archiveDate } from '../lib/utils'
import type { TimelineEvent } from '../types/database'
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Compass, Film, MapPin, Trophy, X } from 'lucide-react'

interface JourneyChapter {
  num: string
  key: string
  title: string
  arabic: string
  status: 'completed' | 'active' | 'upcoming'
  bg: string
  accent: string
  narrative: string
  image: string
  keywords: string[]
}

const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    num: '01',
    key: 'beginning',
    title: 'The Beginning',
    arabic: 'البداية',
    status: 'completed',
    bg: '#042A33',
    accent: '#10DFE6',
    narrative: 'A quiet room, blank whiteboards, and the first spark of shared conviction before anyone knew what the mandate would demand.',
    image: '/images/08-empty-venue.jpg',
    keywords: ['phase 1', 'inaugural', 'kickoff', 'planning', 'mandate', 'opening'],
  },
  {
    num: '02',
    key: 'formation',
    title: 'The Formation',
    arabic: 'التكوين',
    status: 'completed',
    bg: '#13293D',
    accent: '#F2B84B',
    narrative: 'Strangers and peers became divisions — finding rhythm across late-night meetings, sketched layouts, and early consensus.',
    image: '/images/03-documentary-meeting.jpg',
    keywords: ['formation', 'division', 'assembly', 'meeting', 'orientation'],
  },
  {
    num: '03',
    key: 'struggle',
    title: 'The Struggle',
    arabic: 'الكفاح',
    status: 'active',
    bg: '#2A140A',
    accent: '#F78C28',
    narrative: 'Deadlines, heavy equipment, sudden changes, and the quiet resilience of a team that refused to let standards slip.',
    image: '/images/04-bts-preparation.jpg',
    keywords: ['bts', 'preparation', 'rehearsal', 'night', 'setup', 'stage'],
  },
  {
    num: '04',
    key: 'process',
    title: 'The Process',
    arabic: 'المسيرة',
    status: 'active',
    bg: '#004652',
    accent: '#10DFE6',
    narrative: 'Execution in motion — candid laughter between sessions, hands carrying props, and hundreds of small unseen acts of care.',
    image: '/images/02-team-working.jpg',
    keywords: ['active', 'service', 'workshop', 'event', 'programme'],
  },
  {
    num: '05',
    key: 'final',
    title: 'The Final Chapter',
    arabic: 'الختام',
    status: 'upcoming',
    bg: '#041C24',
    accent: '#D9681E',
    narrative: 'The closing gathering yet to be written — where every effort becomes a permanent memory in the KIIFAH archive.',
    image: '/images/01-committee-gathering.jpg',
    keywords: ['closing', 'legacy', 'final', 'yearbook'],
  },
]

export default function JourneyPage() {
  const [mode, setMode] = useState<'chapters' | 'timeline' | 'activities'>('chapters')
  const [activeIdx, setActiveIdx] = useState(0)
  const [selectedMilestone, setSelectedMilestone] = useState<TimelineEvent | null>(null)
  const { settings } = useAuth()
  const avail = settings?.section_visibility?.journey ?? DEFAULT_SECTION_VISIBILITY.journey

  const { data: timeline, loading: tlLoading, error: tlError } = useTimelineEvents(false)
  const { data: activities, loading: actLoading, error: actError } = useActivities(false)

  const chapter = JOURNEY_CHAPTERS[activeIdx]
  const chapterMilestones = timeline.filter(t => {
    const hay = `${t.phase_label} ${t.title} ${t.description}`.toLowerCase()
    return chapter.keywords.some(k => hay.includes(k))
  })
  const displayMilestones = chapterMilestones.length > 0 ? chapterMilestones : timeline.slice(activeIdx, activeIdx + 2)
  const chapterActivities = activities.slice(activeIdx, activeIdx + 2)

  return (
    <AppShell>
      <ReadingProgressBar />

      {/* ─── FULL-BLEED CHAPTER WORLD STAGE ──────────────────────────────────── */}
      <section
        className="relative min-h-[82vh] text-white transition-colors duration-700 overflow-hidden"
        style={{ backgroundColor: chapter.bg }}
      >
        <img
          src={chapter.image}
          alt={chapter.title}
          className="absolute inset-0 w-full h-full object-cover opacity-25 transition-all duration-700"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(180deg, ${chapter.bg}CC 0%, ${chapter.bg}EE 75%, ${chapter.bg} 100%)` }}
          aria-hidden="true"
        />
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 relative z-10 space-y-10">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <span className="font-mono text-xs tracking-[0.28em] uppercase flex items-center gap-2" style={{ color: chapter.accent }}>
                <Compass size={14} /> JOURNEY MAP · EXPLORE OUR STORY
              </span>
              <h1 className="font-display text-4xl md:text-5xl mt-1">Chapters of Kifaah</h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {([
                { id: 'chapters', label: 'Chapter World' },
                { id: 'timeline', label: 'Full Timeline' },
                { id: 'activities', label: 'Programmes' },
              ] as const).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors ${
                    mode === tab.id
                      ? 'bg-[#10DFE6] text-[#042A33] border-[#10DFE6] font-bold'
                      : 'border-white/20 text-white/75 hover:border-white/50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <Link
                to="/achievements"
                className="px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[#F78C28]/50 bg-[#F78C28]/15 text-[#F78C28] hover:bg-[#F78C28] hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <Trophy size={13} /> Achievements
              </Link>
            </div>
          </div>

          {avail === 'coming_later' || avail === 'hidden' ? (
            <SectionPlaceholder availability={avail} sectionName="Journey" />
          ) : (tlError || actError) ? (
            <div className="p-6 bg-red-950/60 border border-red-400/40 text-red-100 text-sm">
              Failed to load journey records: {tlError || actError}
            </div>
          ) : (tlLoading || actLoading) ? (
            <div className="h-72 bg-white/5 border border-white/10 animate-pulse" />
          ) : mode === 'chapters' ? (
            <div className="space-y-10">
              {/* Adventure Chapter Node Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {JOURNEY_CHAPTERS.map((ch, idx) => {
                  const active = idx === activeIdx
                  return (
                    <button
                      key={ch.key}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`text-left p-4 border transition-all duration-300 ${
                        active
                          ? 'bg-white/12 border-white shadow-xl scale-[1.02]'
                          : 'bg-black/25 border-white/15 hover:border-white/45 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold" style={{ color: ch.accent }}>
                          CH.{ch.num}
                        </span>
                        <span className="text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 bg-white/10 text-white/80">
                          {ch.status}
                        </span>
                      </div>
                      <p className="font-display text-xl text-white leading-tight">{ch.title}</p>
                      <p className="font-arabic text-sm text-white/60 mt-1" lang="ar">{ch.arabic}</p>
                    </button>
                  )
                })}
              </div>

              {/* Active Chapter Immersive Spread */}
              <motion.div
                key={chapter.key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid lg:grid-cols-12 gap-8 items-center"
              >
                {/* Chapter Artwork */}
                <div className="lg:col-span-6 relative aspect-[4/3] border border-white/20 overflow-hidden shadow-2xl group">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 bg-black/70 px-3 py-1 font-mono text-xs uppercase tracking-widest" style={{ color: chapter.accent }}>
                    CHAPTER {chapter.num} · {chapter.status}
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-arabic text-2xl" style={{ color: chapter.accent }} lang="ar">{chapter.arabic}</p>
                    <h2 className="font-display text-4xl md:text-5xl text-white">{chapter.title}</h2>
                  </div>
                </div>

                {/* Chapter Narrative & Milestones */}
                <div className="lg:col-span-6 space-y-6">
                  <blockquote className="font-quote text-2xl md:text-3xl italic text-white/95 leading-snug border-l-2 pl-5" style={{ borderColor: chapter.accent }}>
                    “{chapter.narrative}”
                  </blockquote>

                  {displayMilestones.length > 0 && (
                    <div className="space-y-3">
                      <span className="font-mono text-[11px] tracking-[0.25em] text-white/60 uppercase block">
                        MILESTONES IN THIS CHAPTER
                      </span>
                      {displayMilestones.map(m => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSelectedMilestone(m)}
                          className="w-full text-left p-4 bg-white/5 hover:bg-white/12 border border-white/15 hover:border-white/40 transition-all flex items-center justify-between gap-4"
                        >
                          <div>
                            <p className="font-display text-xl text-white">{m.title}</p>
                            <p className="text-xs text-white/65 line-clamp-1 mt-0.5">{m.description}</p>
                          </div>
                          <span className="font-mono text-[11px] shrink-0" style={{ color: chapter.accent }}>
                            {archiveDate(m.event_date)} →
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {chapterActivities.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {chapterActivities.map(act => (
                        <Link
                          key={act.id}
                          to={`/journey/${act.slug}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-[#10DFE6] hover:text-[#042A33] text-xs font-mono transition-colors"
                        >
                          <Film size={13} /> {act.title}
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-white/15">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(i => Math.max(0, i - 1))}
                      disabled={activeIdx === 0}
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/75 hover:text-white disabled:opacity-30"
                    >
                      <ArrowLeft size={14} /> Prev Chapter
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIdx(i => Math.min(JOURNEY_CHAPTERS.length - 1, i + 1))}
                      disabled={activeIdx === JOURNEY_CHAPTERS.length - 1}
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider hover:text-white disabled:opacity-30"
                      style={{ color: chapter.accent }}
                    >
                      Next Chapter <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : mode === 'timeline' ? (
            <div className="bg-white text-[#111D20] p-6 md:p-10 max-w-4xl">
              {timeline.map((e, i) => (
                <TimelineItem
                  key={e.id}
                  event={e}
                  isLast={i === timeline.length - 1}
                  index={i}
                  onInspect={setSelectedMilestone}
                />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((a, i) => <ActivityCard key={a.id} activity={a} index={i} />)}
            </div>
          )}
        </div>
      </section>

      {/* Detailed Milestone Modal */}
      {selectedMilestone && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="milestone-modal-title"
          onClick={() => setSelectedMilestone(null)}
        >
          <div
            className="bg-white border border-[#DCE3E5] max-w-2xl w-full overflow-hidden shadow-2xl relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMilestone(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 bg-[#042A33]/80 text-white flex items-center justify-center hover:bg-[#006071] transition-colors"
              aria-label="Close milestone detail"
            >
              <X size={16} />
            </button>

            {(selectedMilestone.activity?.cover_media?.signed_url || selectedMilestone.journal_entry?.cover_media?.signed_url) && (
              <div className="aspect-[16/9] bg-[#042A33] overflow-hidden">
                <img
                  src={
                    selectedMilestone.activity?.cover_media?.signed_url ||
                    selectedMilestone.journal_entry?.cover_media?.signed_url
                  }
                  alt={selectedMilestone.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3E5] pb-3">
                <span className="archive-index text-[#006071] font-semibold">{selectedMilestone.phase_label}</span>
                <span className="archive-index text-[#526266] flex items-center gap-1.5">
                  <Calendar size={12} /> {formatDate(selectedMilestone.event_date)}
                </span>
              </div>

              <h3 id="milestone-modal-title" className="font-display text-3xl text-[#111D20]">
                {selectedMilestone.title}
              </h3>

              <p className="text-[#526266] text-base leading-relaxed">{selectedMilestone.description}</p>

              {selectedMilestone.activity && (
                <div className="pt-4 border-t border-[#DCE3E5] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3 text-xs text-[#526266]">
                    {selectedMilestone.activity.location && (
                      <span className="flex items-center gap-1">
                        <MapPin size={13} className="text-[#F78C28]" />
                        {selectedMilestone.activity.location}
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/journey/${selectedMilestone.activity.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#006071] hover:bg-[#004652] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Open Full Activity <ArrowUpRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </AppShell>
  )
}
