import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { ActivityCard } from '../components/editorial/ActivityCard'
import { TimelineItem } from '../components/editorial/TimelineItem'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { DEMO_PUBLISHED_ACTIVITIES, DEMO_PUBLISHED_TIMELINE } from '../lib/demoData'
import { useState } from 'react'

export default function JourneyPage() {
  const [view, setView] = useState<'grid' | 'timeline'>('grid')
  const { settings } = useAuth()
  const avail = settings?.section_visibility?.journey ?? DEFAULT_SECTION_VISIBILITY.journey

  return (
    <AppShell>
      <EditorialHero
        title="The Journey"
        arabicTitle="الرحلة"
        badge="KIIFAH · Activities"
        archiveIndex="04 — JOURNEY"
        subtitle="Documented milestones and activities as the committee period unfolds."
      />
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {(['grid', 'timeline'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-4 py-1.5 text-xs border rounded-sm transition-colors capitalize ` +
                  (view === v ? 'bg-[#006071] text-white border-[#006071]' : 'border-[#DCE3E5] text-[#526266] hover:border-[#006071]/30')}
              >
                {v}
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
              <div className="max-w-2xl">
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
    </AppShell>
  )
}
