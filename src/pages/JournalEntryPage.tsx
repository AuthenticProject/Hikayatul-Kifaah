import { useParams, Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { ReactionBar } from '../components/editorial/ReactionBar'
import { DEMO_JOURNAL_ENTRIES } from '../lib/demoData'
import { categoryLabel, formatDate, archiveDate } from '../lib/utils'
import { ArrowLeft, Clock, Tag } from 'lucide-react'
import NotFoundPage from './NotFoundPage'

export default function JournalEntryPage() {
  const { slug } = useParams<{ slug: string }>()
  const entry = DEMO_JOURNAL_ENTRIES.find(e => e.slug === slug)
  if (!entry) return <NotFoundPage />

  return (
    <AppShell>
      <EditorialHero
        title={entry.title}
        badge={`KIIFAH Journal · ${categoryLabel(entry.category)}`}
        archiveIndex="05 — JOURNAL DISPATCH"
        subtitle={entry.excerpt}
        date={formatDate(entry.entry_date)}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 space-y-12">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-[#DCE3E5] pb-4">
          <Link
            to="/journal"
            className="text-xs archive-index text-[#006071] hover:text-[#004652] inline-flex items-center gap-1.5 font-bold"
          >
            <ArrowLeft size={13} /> Back to Journal Index
          </Link>
          <span className="text-xs font-mono text-[#526266]">CHRONICLE ID: {entry.slug.toUpperCase()}</span>
        </div>

        {/* Feature Story Meta Card */}
        <div className="bg-white border border-[#DCE3E5] p-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="archive-index text-[#006071] font-bold">CATEGORY:</span>
            <span className="px-2.5 py-1 bg-[#006071]/10 text-[#006071] border border-[#006071]/20 font-medium">
              {categoryLabel(entry.category)}
            </span>
          </div>
          <div className="flex items-center gap-4 text-[#526266]">
            <span className="flex items-center gap-1"><Clock size={13} /> 3 min read</span>
            <span>·</span>
            <span className="archive-index">{archiveDate(entry.entry_date)}</span>
          </div>
        </div>

        {/* Lead Quote in Tentang Nanti font */}
        {entry.excerpt && (
          <blockquote className="border-l-3 border-[#F78C28] pl-6 py-3 bg-[#F8F8F8]">
            <p className="font-quote text-2xl md:text-3xl text-[#111D20] italic leading-snug">
              “{entry.excerpt}”
            </p>
          </blockquote>
        )}

        {/* Rich Narrative Body */}
        <article className="prose prose-slate max-w-none text-[#526266] leading-relaxed text-base space-y-6">
          <div
            className="space-y-4"
            dangerouslySetInnerHTML={{
              __html: entry.body_markdown
                .split('\n')
                .map(line => {
                  if (line.startsWith('## ')) {
                    return `<h2 class="font-display text-3xl text-[#111D20] mt-8 mb-4 border-b border-[#DCE3E5] pb-2">${line.replace('## ', '')}</h2>`
                  }
                  if (line.startsWith('> [!NOTE]')) {
                    return `<div class="p-4 bg-teal-50 border-l-2 border-[#006071] text-xs text-[#006071] my-4">${line.replace('> [!NOTE]', '')}</div>`
                  }
                  if (line.startsWith('> ')) {
                    return `<blockquote class="border-l-2 border-[#10DFE6] pl-4 italic text-[#111D20] my-4">${line.replace('> ', '')}</blockquote>`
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

        {/* Tags */}
        {entry.tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap pt-4 border-t border-[#DCE3E5]">
            <Tag size={14} className="text-[#526266]" />
            {entry.tags.map(t => (
              <span key={t} className="text-xs bg-white border border-[#DCE3E5] px-2.5 py-1 text-[#526266]">
                #{t}
              </span>
            ))}
          </div>
        )}

        {/* Reactions Section */}
        <div className="bg-white border border-[#DCE3E5] p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display text-2xl text-[#111D20]">Member Responses</h3>
            <p className="text-xs text-[#526266]">React to this behind-the-scenes dispatch.</p>
          </div>
          <ReactionBar
            counts={entry.reaction_counts ?? { like: 0, support: 0, inspiring: 0 }}
            myReactions={entry.my_reactions ?? []}
            onReact={t => console.log('react', t)}
            onUnreact={t => console.log('unreact', t)}
          />
        </div>
      </div>
    </AppShell>
  )
}
