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
import { ArrowUpRight, Calendar, MapPin, X } from 'lucide-react'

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
  const [view, setView] = useState<'timeline' | 'grid'>('timeline')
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
            <div className="flex gap-2">
              {(['timeline', 'grid'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-4 py-1.5 text-xs archive-index border transition-colors capitalize ${
                    view === v
                      ? 'bg-[#006071] text-white border-[#006071]'
                      : 'bg-white border-[#DCE3E5] text-[#526266] hover:border-[#006071]/40'
                  }`}
                >
                  {v === 'timeline' ? 'Chronicle Timeline' : 'Activity Grid'}
                </button>
              ))}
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
              {view === 'grid' ? (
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
