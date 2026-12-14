import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { ActivityCard } from '../components/editorial/ActivityCard'
import { TimelineItem } from '../components/editorial/TimelineItem'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { ReadingProgressBar } from '../components/ui/ReadingProgressBar'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY, committeeWeek } from '../lib/chronicle'
import { useActivities, useTimelineEvents } from '../lib/useChronicleData'
import { formatDate, archiveDate } from '../lib/utils'
import type { TimelineEvent } from '../types/database'
import { ArrowUpRight, Calendar, Compass, Film, MapPin, Trophy, X } from 'lucide-react'

interface JourneyChapter {
  num: string
  key: string
  title: string
  arabic: string
  status: 'completed' | 'active' | 'upcoming'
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
    narrative: 'The closing gathering yet to be written — where every effort becomes a permanent memory in the KIIFAH archive.',
    image: '/images/01-committee-gathering.jpg',
    keywords: ['closing', 'legacy', 'final', 'yearbook'],
  },
]

function journeyProgressPct(startStr: string | null, endStr: string | null): number {
  if (!startStr || !endStr) return 45
  const start = new Date(startStr).getTime()
  const end = new Date(endStr).getTime()
  const now = Date.now()
  if (end <= start) return 100
  const pct = ((now - start) / (end - start)) * 100
  return Math.max(8, Math.min(100, Math.round(pct)))
}

export default function JourneyPage() {
  const [view, setView] = useState<'map' | 'timeline' | 'grid'>('map')
  const [activeChapterIdx, setActiveChapterIdx] = useState(0)
  const [selectedMilestone, setSelectedMilestone] = useState<TimelineEvent | null>(null)
  const { settings } = useAuth()
  const avail = settings?.section_visibility?.journey ?? DEFAULT_SECTION_VISIBILITY.journey

  const { data: timeline, loading: tlLoading, error: tlError } = useTimelineEvents(false)
  const { data: activities, loading: actLoading, error: actError } = useActivities(false)

  const week = committeeWeek(settings?.journey_start_date ?? '2026-10-01')
  const progressPct = journeyProgressPct(
    settings?.journey_start_date ?? '2026-10-01',
    settings?.journey_end_date ?? '2027-01-31',
  )

  return (
    <AppShell>
      <ReadingProgressBar />

      <EditorialHero
        title="The Journey"
        arabicTitle="الرحلة"
        badge="KIIFAH · Four-Month Mandate"
        archiveIndex="04 — JOURNEY"
        subtitle="Documented milestones and activities as the committee period unfolds."
        accentColor="#F2B84B"
      />

      <div className="bg-[#F8F8F8] min-h-[60vh] relative overflow-hidden">
        <div className="chapter-number text-[#006071]" aria-hidden="true" style={{ top: '1rem', right: '1rem' }}>
          04
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 space-y-10 relative z-10">
          {/* Animated Four-Month Progress Indicator */}
          <div className="bg-white border border-[#DCE3E5] p-6 md:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="archive-index text-[#006071] font-semibold block">FOUR-MONTH MANDATE PROGRESS</span>
                <p className="font-display text-2xl text-[#111D20] mt-0.5">
                  Week {week > 0 ? String(week).padStart(2, '0') : '01'} · {timeline.length} Documented Milestones
                </p>
              </div>
              <span className="font-mono text-xs text-[#006071] bg-[#E3F5F7] px-3 py-1.5 border border-[#006071]/20">
                {archiveDate(settings?.journey_start_date ?? '2026-10-01')} — {archiveDate(settings?.journey_end_date ?? '2027-01-31')}
              </span>
            </div>

            <div className="h-2 bg-[#DCE3E5] overflow-hidden" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-[#006071] via-[#10DFE6] to-[#F78C28]"
              />
            </div>

            <div className="flex flex-wrap justify-between text-[11px] archive-index text-[#526266]">
              <span>Phase 1 · Foundation</span>
              <span>Phase 2 · Active Service</span>
              <span>Phase 3 · Legacy</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE3E5] pb-5">
            <div className="flex gap-2 flex-wrap">
              {([
                { id: 'map', label: 'Chapter Map' },
                { id: 'timeline', label: 'Chronicle Timeline' },
                { id: 'grid', label: 'Activity Grid' },
              ] as const).map(v => (
                <button
                  key={v.id}
                  onClick={() => setView(v.id)}
                  className={`px-4 py-1.5 text-xs archive-index border transition-colors ${
                    view === v.id
                      ? 'bg-[#006071] text-white border-[#006071]'
                      : 'bg-white border-[#DCE3E5] text-[#526266] hover:border-[#006071]/40'
                  }`}
                >
                  {v.label}
                </button>
              ))}
              <Link
                to="/achievements"
                className="px-4 py-1.5 text-xs archive-index border border-[#F78C28]/40 bg-[#F78C28]/10 text-[#D9681E] hover:bg-[#F78C28] hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <Trophy size={12} /> Achievements
              </Link>
            </div>
            <ChronicleStatus availability={avail} />
          </div>

          {avail === 'coming_later' || avail === 'hidden' ? (
            <SectionPlaceholder availability={avail} sectionName="04 — Journey" />
          ) : (tlError || actError) ? (
            <div className="p-6 bg-red-50 border border-red-200 text-red-800 text-sm">
              Failed to load journey records: {tlError || actError}
            </div>
          ) : (tlLoading || actLoading) ? (
            <div className="space-y-4">
              {[1, 2, 3].map(n => (
                <div key={n} className="h-28 bg-white border border-[#DCE3E5] animate-shimmer" />
              ))}
            </div>
          ) : (
            <>
              {view === 'map' ? (
                (() => {
                  const chapter = JOURNEY_CHAPTERS[activeChapterIdx]
                  const chapterMilestones = timeline.filter(t => {
                    const hay = `${t.phase_label} ${t.title} ${t.description}`.toLowerCase()
                    return chapter.keywords.some(k => hay.includes(k))
                  })
                  const displayMilestones = chapterMilestones.length > 0 ? chapterMilestones : timeline.slice(activeChapterIdx, activeChapterIdx + 2)
                  const chapterActivities = activities.slice(activeChapterIdx, activeChapterIdx + 2)

                  return (
                    <div className="space-y-8">
                      {/* Interactive 5-Node Chapter Map */}
                      <div className="bg-[#042A33] text-white p-6 md:p-8 border border-[#006071]/40 relative overflow-hidden">
                        <div className="grain-overlay" aria-hidden="true" />
                        <div className="relative z-10 space-y-6">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <span className="archive-index text-[#10DFE6] flex items-center gap-2">
                              <Compass size={14} /> EXPLORABLE STORY MAP · 05 CHAPTERS
                            </span>
                            <span className="font-mono text-[11px] text-white/50">
                              Select a chapter node to inspect its moments
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                            {JOURNEY_CHAPTERS.map((ch, idx) => {
                              const isSelected = idx === activeChapterIdx
                              return (
                                <button
                                  key={ch.key}
                                  type="button"
                                  onClick={() => setActiveChapterIdx(idx)}
                                  className={`text-left p-4 border transition-all duration-300 relative ${
                                    isSelected
                                      ? 'bg-[#006071] border-[#10DFE6] shadow-[0_0_20px_rgba(16,223,230,0.18)]'
                                      : 'bg-[#004652]/40 border-white/15 hover:border-[#10DFE6]/50'
                                  }`}
                                >
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="font-mono text-xs text-[#10DFE6]">{ch.num}</span>
                                    <span
                                      className={`text-[9px] uppercase tracking-widest px-1.5 py-0.5 ${
                                        ch.status === 'completed'
                                          ? 'bg-[#10DFE6]/20 text-[#10DFE6]'
                                          : ch.status === 'active'
                                            ? 'bg-[#F78C28]/25 text-[#F78C28]'
                                            : 'bg-white/10 text-white/50'
                                      }`}
                                    >
                                      {ch.status}
                                    </span>
                                  </div>
                                  <p className="font-display text-lg text-white leading-tight">{ch.title}</p>
                                  <p className="font-arabic text-sm text-[#10DFE6]/75 mt-1" lang="ar">{ch.arabic}</p>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Selected Chapter Immersive Spread */}
                      <motion.div
                        key={chapter.key}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="grid lg:grid-cols-12 gap-8 bg-white border border-[#DCE3E5] overflow-hidden"
                      >
                        <div className="lg:col-span-6 relative min-h-[280px] bg-[#042A33] overflow-hidden">
                          <img
                            src={chapter.image}
                            alt={chapter.title}
                            className="w-full h-full object-cover opacity-85"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#042A33]/90 via-transparent to-transparent" />
                          <div className="absolute bottom-5 left-5 right-5 text-white">
                            <span className="archive-index text-[#10DFE6]">CHAPTER {chapter.num}</span>
                            <h2 className="font-display text-3xl md:text-4xl mt-1">{chapter.title}</h2>
                            <p className="font-arabic text-xl text-[#10DFE6]/85" lang="ar">{chapter.arabic}</p>
                          </div>
                        </div>

                        <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between space-y-6">
                          <div className="space-y-4">
                            <p className="font-quote text-xl italic text-[#111D20] leading-relaxed border-l-2 border-[#F78C28] pl-4">
                              {chapter.narrative}
                            </p>

                            {displayMilestones.length > 0 && (
                              <div className="space-y-2.5 pt-2">
                                <span className="archive-index text-[#006071] block">KEY MILESTONES IN THIS CHAPTER</span>
                                {displayMilestones.map(m => (
                                  <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => setSelectedMilestone(m)}
                                    className="w-full text-left p-3 border border-[#DCE3E5] hover:border-[#006071] hover:bg-[#F8F8F8] transition-colors flex items-center justify-between gap-3"
                                  >
                                    <div>
                                      <p className="font-medium text-sm text-[#111D20]">{m.title}</p>
                                      <p className="text-xs text-[#526266] line-clamp-1">{m.description}</p>
                                    </div>
                                    <span className="font-mono text-[10px] text-[#006071] shrink-0">
                                      {archiveDate(m.event_date)}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            )}

                            {chapterActivities.length > 0 && (
                              <div className="space-y-2 pt-2">
                                <span className="archive-index text-[#526266] block">RELATED MEMORIES &amp; PROGRAMMES</span>
                                <div className="flex flex-wrap gap-2">
                                  {chapterActivities.map(act => (
                                    <Link
                                      key={act.id}
                                      to={`/journey/${act.slug}`}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#E3F5F7] text-[#006071] text-xs hover:bg-[#006071] hover:text-white transition-colors"
                                    >
                                      <Film size={12} /> {act.title}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-[#DCE3E5] text-xs">
                            <button
                              type="button"
                              onClick={() => setActiveChapterIdx(i => Math.max(0, i - 1))}
                              disabled={activeChapterIdx === 0}
                              className="archive-index text-[#526266] hover:text-[#006071] disabled:opacity-30"
                            >
                              ← Previous Chapter
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveChapterIdx(i => Math.min(JOURNEY_CHAPTERS.length - 1, i + 1))}
                              disabled={activeChapterIdx === JOURNEY_CHAPTERS.length - 1}
                              className="archive-index text-[#006071] hover:text-[#F78C28] disabled:opacity-30"
                            >
                              Next Chapter →
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  )
                })()
              ) : view === 'grid' ? (
                activities.length === 0 ? (
                  <SectionPlaceholder availability="ongoing" sectionName="04 — Activities" />
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activities.map((a, i) => <ActivityCard key={a.id} activity={a} index={i} />)}
                  </div>
                )
              ) : (
                timeline.length === 0 ? (
                  <SectionPlaceholder availability="ongoing" sectionName="04 — Timeline" />
                ) : (
                  <div className="max-w-4xl">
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
                )
              )}

              {avail === 'ongoing' && (
                <SectionPlaceholder
                  availability="ongoing"
                  sectionName="More Milestones Ahead"
                  customTitle="The journey is still underway"
                  customSubtitle="Upcoming activities and documentation will be added here as each programme takes place."
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Detailed Milestone Modal */}
      {selectedMilestone && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-xs"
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

              {selectedMilestone.journal_entry && (
                <div className="pt-4 border-t border-[#DCE3E5] flex justify-end">
                  <Link
                    to={`/journal/${selectedMilestone.journal_entry.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#006071] hover:bg-[#004652] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Read Linked Dispatch <ArrowUpRight size={14} />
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
