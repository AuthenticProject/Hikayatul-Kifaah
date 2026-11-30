import { useState } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { JournalCard } from '../components/editorial/JournalCard'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { DEMO_PUBLISHED_JOURNAL } from '../lib/demoData'
import { categoryLabel, archiveDate, formatDate } from '../lib/utils'
import type { JournalCategory } from '../types/database'
import { Link } from 'react-router-dom'
import { Search, ArrowUpRight } from 'lucide-react'

const CATEGORIES: (JournalCategory | 'all')[] = [
  'all', 'behind_the_scenes', 'random_moments', 'candid', 'little_stories', 'kifaah_notes', 'photo_dumps', 'hall_of_moments'
]

export default function JournalPage() {
  const [cat, setCat] = useState<JournalCategory | 'all'>('all')
  const [query, setQuery] = useState('')
  const { settings } = useAuth()
  const avail = settings?.section_visibility?.journal ?? DEFAULT_SECTION_VISIBILITY.journal

  const filtered = DEMO_PUBLISHED_JOURNAL.filter(e => {
    const matchCat = cat === 'all' || e.category === cat
    const matchQ = !query ||
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      e.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
    return matchCat && matchQ
  })

  const lead = filtered[0]
  const rest = filtered.slice(1)

  return (
    <AppShell>
      <EditorialHero
        title="Journal & Dispatches"
        arabicTitle="المذكرات والتدوينات"
        badge="KIIFAH · Editorial Publication"
        archiveIndex="05 — JOURNAL"
        subtitle="Behind-the-scenes notes, candid moments, and field stories written while the committee is active."
      />

      <div className="bg-[#F4EFE6] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-12">
          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#111D20]/15 pb-6">
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={`px-3 py-1.5 text-xs archive-index transition-colors ${
                    cat === c
                      ? 'bg-[#006071] text-white'
                      : 'bg-white/70 border border-[#111D20]/15 text-[#526266] hover:border-[#006071]'
                  }`}
                >
                  {c === 'all' ? 'All Dispatches' : categoryLabel(c)}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative min-w-56 flex-1 lg:flex-initial">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#526266]" />
                <input
                  type="search"
                  placeholder="Search stories or tags…"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#111D20]/15 focus:outline-none focus:border-[#006071]"
                />
              </div>
              <ChronicleStatus availability={avail} />
            </div>
          </div>

          {avail === 'coming_later' || avail === 'hidden' ? (
            <SectionPlaceholder availability={avail} sectionName="05 — Journal" />
          ) : filtered.length === 0 ? (
            <SectionPlaceholder
              availability="ongoing"
              sectionName="05 — Journal"
              customTitle="No published entries match this filter yet"
              customSubtitle="More moments will be added soon as contributors submit stories and editors publish them."
            />
          ) : (
            <div className="space-y-12">
              {/* Featured Magazine Lead */}
              {lead && (
                <article className="bg-white border border-[#111D20]/10 p-8 md:p-12 grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="archive-index px-2 py-0.5 bg-[#C85524] text-white">FEATURED</span>
                      <span className="archive-index text-[#006071]">{categoryLabel(lead.category)}</span>
                      <span className="archive-index text-[#526266]">· {archiveDate(lead.entry_date)}</span>
                    </div>
                    <h2 className="font-display text-4xl md:text-5xl text-[#111D20] leading-tight">
                      <Link to={`/journal/${lead.slug}`} className="hover:text-[#006071] transition-colors">
                        {lead.title}
                      </Link>
                    </h2>
                    <p className="text-[#526266] text-base leading-relaxed">{lead.excerpt}</p>
                    <Link
                      to={`/journal/${lead.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#006071] hover:text-[#C85524] pt-2"
                    >
                      <span>Read Full Dispatch</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                  <div className="lg:col-span-5 bg-[#042A33] text-white p-8 aspect-[4/3] flex flex-col justify-between relative overflow-hidden">
                    {lead.cover_media?.signed_url && (
                      <img
                        src={lead.cover_media.signed_url}
                        alt={lead.cover_media.alt_text || lead.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-55"
                        loading="eager"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-[#042A33]/45 to-[#042A33]/30" aria-hidden="true" />
                    <span className="relative z-10 archive-index text-[#10DFE6]">FIELD EDITION</span>
                    <div className="relative z-10">
                      <p className="font-quote text-2xl italic text-white/95">“{lead.excerpt}”</p>
                      <p className="archive-index text-white/65 mt-3">{formatDate(lead.entry_date)}</p>
                    </div>
                  </div>
                </article>
              )}

              {/* Supporting Entries */}
              {rest.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {rest.map((e, i) => <JournalCard key={e.id} entry={e} index={i} />)}
                </div>
              )}

              {avail === 'ongoing' && (
                <p className="text-center archive-index text-[#526266] pt-4">
                  The story is still being written — new entries are published continuously
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
