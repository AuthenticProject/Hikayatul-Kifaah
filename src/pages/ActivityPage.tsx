import { useParams, Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { ReactionBar } from '../components/editorial/ReactionBar'
import { DEMO_ACTIVITIES } from '../lib/demoData'
import { formatDate } from '../lib/utils'
import { MapPin, Calendar, ArrowLeft, CheckCircle2 } from 'lucide-react'
import NotFoundPage from './NotFoundPage'

export default function ActivityPage() {
  const { slug } = useParams<{ slug: string }>()
  const activity = DEMO_ACTIVITIES.find(a => a.slug === slug)
  if (!activity) return <NotFoundPage />

  return (
    <AppShell>
      <EditorialHero
        title={activity.title}
        badge="KIIFAH · Activity Chronicle"
        coverUrl={activity.cover_media?.signed_url}
        archiveIndex="04 — JOURNEY"
        subtitle={activity.summary}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 space-y-10">
        <div className="flex items-center justify-between border-b border-[#DCE3E5] pb-4">
          <Link
            to="/journey"
            className="text-xs archive-index text-[#006071] hover:text-[#004652] inline-flex items-center gap-1.5 font-bold"
          >
            <ArrowLeft size={13} /> Return to Journey Timeline
          </Link>
          <span className="text-xs font-mono text-[#526266]">RECORD: {activity.slug.toUpperCase()}</span>
        </div>

        {/* Documentary Metadata Bar */}
        <div className="bg-white border border-[#DCE3E5] p-6 grid sm:grid-cols-3 gap-6 text-xs">
          <div className="space-y-1">
            <span className="text-[10px] archive-index text-[#526266] block">DATE & TIME</span>
            <div className="flex items-center gap-2 font-medium text-[#111D20]">
              <Calendar size={14} className="text-[#006071]" />
              {formatDate(activity.activity_date)}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] archive-index text-[#526266] block">LOCATION</span>
            <div className="flex items-center gap-2 font-medium text-[#111D20]">
              <MapPin size={14} className="text-[#F78C28]" />
              {activity.location || 'TBA'}
            </div>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] archive-index text-[#526266] block">STATUS</span>
            <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <CheckCircle2 size={14} />
              Published Milestone
            </div>
          </div>
        </div>

        {/* Narrative Article */}
        <article className="prose prose-slate max-w-none text-[#526266] leading-relaxed text-base space-y-6">
          <blockquote className="bg-[#F8F8F8] border-l-4 border-[#006071] p-6 text-xl font-quote text-[#111D20] italic">
            “{activity.summary}”
          </blockquote>

          <div
            className="space-y-4"
            dangerouslySetInnerHTML={{
              __html: activity.body_markdown
                .split('\n')
                .map(line => {
                  if (line.startsWith('## ')) {
                    return `<h2 class="font-display text-3xl text-[#111D20] mt-8 mb-4">${line.replace('## ', '')}</h2>`
                  }
                  if (line.startsWith('> [!NOTE]')) {
                    return `<div class="p-4 bg-teal-50 border-l-2 border-[#006071] text-xs text-[#006071] my-4">${line.replace('> [!NOTE]', '')}</div>`
                  }
                  if (line.trim().length > 0) {
                    return `<p class="leading-relaxed">${line}</p>`
                  }
                  return ''
                })
                .join(''),
            }}
          />
        </article>

        {/* Reactions Section */}
        <div className="border-t border-[#DCE3E5] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display text-xl text-[#111D20]">Committee Feedback & Reactions</h3>
            <p className="text-xs text-[#526266]">Acknowledge the efforts of the organizers and field crews.</p>
          </div>
          <ReactionBar
            counts={activity.reaction_counts ?? { like: 0, support: 0, inspiring: 0 }}
            myReactions={activity.my_reactions ?? []}
            onReact={t => console.log('react', t)}
            onUnreact={t => console.log('unreact', t)}
          />
        </div>
      </div>
    </AppShell>
  )
}
