import { useParams, Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { ReactionBar } from '../components/editorial/ReactionBar'
import { ReadingProgressBar } from '../components/ui/ReadingProgressBar'
import { DEMO_JOURNAL_ENTRIES } from '../lib/demoData'
import { categoryLabel, formatDate, archiveDate } from '../lib/utils'
import { ArrowLeft, ArrowRight, Clock, Tag } from 'lucide-react'
import NotFoundPage from './NotFoundPage'

export default function JournalEntryPage() {
  const { slug } = useParams<{ slug: string }>()
  const idx = DEMO_JOURNAL_ENTRIES.findIndex(e => e.slug === slug)
  const entry = idx >= 0 ? DEMO_JOURNAL_ENTRIES[idx] : undefined
  if (!entry) return <NotFoundPage />

  const prevEntry = idx > 0 ? DEMO_JOURNAL_ENTRIES[idx - 1] : null
  const nextEntry = idx < DEMO_JOURNAL_ENTRIES.length - 1 ? DEMO_JOURNAL_ENTRIES[idx + 1] : null

  return (
    <AppShell>
      <ReadingProgressBar />

      <EditorialHero
        title={entry.title}
        badge={`KIIFAH Journal · ${categoryLabel(entry.category)}`}
        archiveIndex="05 — JOURNAL DISPATCH"
        coverUrl={entry.cover_media?.signed_url}
        subtitle={entry.excerpt}
        date={formatDate(entry.entry_date)}
        accentColor="#F78C28"
      />

      <div className="bg-[#F4EFE6]/45 paper-texture">
        <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 space-y-12 relative z-10">
          {/* Navigation Breadcrumb */}
          <div className="flex items-center justify-between border-b border-[#DCE3E5] pb-4">
            <Link
              to="/journal"
              className="text-xs archive-index text-[#006071] hover:text-[#004652] inline-flex items-center gap-1.5 font-bold link-underline"
            >
              <ArrowLeft size={13} /> Back to Journal Index
            </Link>
            <span className="text-xs font-mono text-[#526266]">CHRONICLE ID: {entry.slug.toUpperCase()}</span>
          </div>

          {/* Feature Story Meta Card */}
          <div className="bg-white border border-[#DCE3E5] p-6 flex flex-wrap items-center justify-between gap-4 text-xs relative">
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

          {/* Lead Quote in TNanti font */}
          {entry.excerpt && (
            <blockquote className="pull-quote bg-white/80 py-5 pr-6 border border-[#DCE3E5] border-l-3 border-l-[#F78C28]">
              “{entry.excerpt}”
            </blockquote>
          )}

          {/* Rich Narrative Body */}
          <article className="prose prose-slate max-w-none text-[#526266] leading-relaxed text-base space-y-6 bg-white border border-[#DCE3E5] p-8 md:p-12">
            <div
              className="space-y-4 [&>p:first-of-type::first-letter]:font-display [&>p:first-of-type::first-letter]:text-5xl [&>p:first-of-type::first-letter]:float-left [&>p:first-of-type::first-letter]:mr-2.5 [&>p:first-of-type::first-letter]:leading-none [&>p:first-of-type::first-letter]:text-[#C85524]"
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
                      return `<blockquote class="font-quote text-xl border-l-2 border-[#10DFE6] pl-4 italic text-[#111D20] my-4">${line.replace('> ', '')}</blockquote>`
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
                <span key={t} className="text-xs bg-white border border-[#DCE3E5] px-2.5 py-1 text-[#526266] archive-index">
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

          {/* Prev / Next Dispatch Navigation */}
          {(prevEntry || nextEntry) && (
            <nav aria-label="Adjacent dispatches" className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#DCE3E5]">
              {prevEntry ? (
                <Link
                  to={`/journal/${prevEntry.slug}`}
                  className="group bg-white border border-[#DCE3E5] hover:border-[#006071] p-5 transition-colors space-y-1"
                >
                  <span className="archive-index text-[#526266] inline-flex items-center gap-1.5">
                    <ArrowLeft size={12} /> Previous Dispatch
                  </span>
                  <p className="font-display text-xl text-[#111D20] group-hover:text-[#006071] transition-colors">
                    {prevEntry.title}
                  </p>
                </Link>
              ) : <div />}

              {nextEntry && (
                <Link
                  to={`/journal/${nextEntry.slug}`}
                  className="group bg-white border border-[#DCE3E5] hover:border-[#006071] p-5 transition-colors space-y-1 sm:text-right"
                >
                  <span className="archive-index text-[#526266] inline-flex items-center gap-1.5 sm:justify-end">
                    Next Dispatch <ArrowRight size={12} />
                  </span>
                  <p className="font-display text-xl text-[#111D20] group-hover:text-[#006071] transition-colors">
                    {nextEntry.title}
                  </p>
                </Link>
              )}
            </nav>
          )}
        </div>
      </div>
    </AppShell>
  )
}
