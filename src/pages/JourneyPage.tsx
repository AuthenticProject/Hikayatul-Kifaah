import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { ActivityCard } from '../components/editorial/ActivityCard'
import { TimelineItem } from '../components/editorial/TimelineItem'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { ReadingProgressBar } from '../components/ui/ReadingProgressBar'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { DEMO_PUBLISHED_ACTIVITIES, DEMO_PUBLISHED_TIMELINE } from '../lib/demoData'
import { useState } from 'react'

export default function JourneyPage() {
  const [view, setView] = useState<'timeline' | 'grid'>('timeline')
  const { settings } = useAuth()
  const avail = settings?.section_visibility?.journey ?? DEFAULT_SECTION_VISIBILITY.journey

  return (
    <AppShell>
      <ReadingProgressBar />

      <EditorialHero
        title="The Journey"
        arabicTitle="الرحلة"
        badge="KIIFAH · Activities & Milestones"
        archiveIndex="04 — JOURNEY"
        subtitle="Documented milestones and activities as the committee period unfolds."
        accentColor="#F2B84B"
      />

      <div className="bg-[#F8F8F8] min-h-[60vh] relative overflow-hidden">
        <div className="chapter-number text-[#006071]" aria-hidden="true" style={{ top: '1rem', right: '1rem' }}>
          04
        </div>

        <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 space-y-10 relative z-10">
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
          ) : (
            <>
              {view === 'grid' ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {DEMO_PUBLISHED_ACTIVITIES.map((a, i) => <ActivityCard key={a.id} activity={a} index={i} />)}
                </div>
              ) : (
                <div className="max-w-3xl">
                  {DEMO_PUBLISHED_TIMELINE.map((e, i) => (
                    <TimelineItem key={e.id} event={e} isLast={i === DEMO_PUBLISHED_TIMELINE.length - 1} index={i} />
                  ))}
                </div>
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
    </AppShell>
  )
}
