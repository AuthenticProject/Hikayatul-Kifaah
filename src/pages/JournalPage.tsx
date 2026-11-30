import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { JournalCard } from '../components/editorial/JournalCard'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { MediaLightbox } from '../components/editorial/MediaLightbox'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { useJournalEntries } from '../lib/useChronicleData'
import { categoryLabel, archiveDate, formatDate } from '../lib/utils'
import type { ContentMedia, JournalCategory } from '../types/database'
import { Search, ArrowUpRight, Maximize2, Calendar } from 'lucide-react'

const CATEGORIES: (JournalCategory | 'all')[] = [
  'all', 'behind_the_scenes', 'random_moments', 'candid', 'little_stories', 'kifaah_notes', 'photo_dumps', 'hall_of_moments'
]

function monthKey(iso: string): string {
  return iso.slice(0, 7) // YYYY-MM
}

function monthLabel(ym: string): string {
  const [y, m] = ym.split('-')
  const d = new Date(Number(y), Number(m) - 1, 1)
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

export default function JournalPage() {
  const [cat, setCat] = useState<JournalCategory | 'all'>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const { settings } = useAuth()
  const avail = settings?.section_visibility?.journal ?? DEFAULT_SECTION_VISIBILITY.journal
  const { data: entries, loading, error } = useJournalEntries(false)

  const availableMonths = useMemo(() => {
    const set = new Set(entries.map(e => monthKey(e.entry_date)))
    return Array.from(set).sort().reverse()
  }, [entries])

  const filtered = useMemo(() => {
    return entries.filter(e => {
      const matchCat = cat === 'all' || e.category === cat
      const matchDate = dateFilter === 'all' || monthKey(e.entry_date) === dateFilter
      const matchQ = !query ||
        e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        e.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      return matchCat && matchDate && matchQ
    })
  }, [entries, cat, dateFilter, query])

  const lead = filtered.find(e => e.is_featured) ?? filtered[0]
  const rest = filtered.filter(e => e.id !== lead?.id)

  const lightboxMedia: ContentMedia[] = useMemo(() => {
    return filtered
      .filter(e => e.cover_media?.signed_url)
      .map((e, idx) => ({
        id: `jnl-lb-${e.id}`,
        content_type: 'journal',
        content_id: e.id,
        media_id: e.cover_media!.id,
        caption: `${e.title} — ${formatDate(e.entry_date)}`,
        sort_order: idx,
        created_at: '',
        media: e.cover_media!,
      }))
  }, [filtered])

  const openPhotoInLightbox = (entryId: string) => {
    const idx = lightboxMedia.findIndex(m => m.content_id === entryId)
    if (idx >= 0) setLightboxIdx(idx)
  }

  return (
    <AppShell>
      <EditorialHero
        title="Journal & Dispatches"
        arabicTitle="المذكرات والتدوينات"
        badge="KIIFAH · Living Editorial Publication"
        archiveIndex="05 — JOURNAL"
        subtitle="Behind-the-scenes notes, candid moments, and field stories written while the committee is active."
      />

      <div className="bg-[#F4EFE6] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-12">
          {/* Controls */}
          <div className="space-y-4 border-b border-[#111D20]/15 pb-6">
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

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Date Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <Calendar size={14} className="text-[#526266]" />
                <select
                  aria-label="Filter dispatches by month"
                  value={dateFilter}
                  onChange={e => setDateFilter(e.target.value)}
                  className="px-3 py-1.5 text-xs bg-white border border-[#111D20]/15 text-[#111D20] focus:outline-none focus:border-[#006071]"
                >
                  <option value="all">All Dates</option>
                  {availableMonths.map(ym => (
                    <option key={ym} value={ym}>{monthLabel(ym)}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative min-w-56 flex-1 sm:flex-initial">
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
          </div>

          {avail === 'coming_later' || avail === 'hidden' ? (
            <SectionPlaceholder availability={avail} sectionName="05 — Journal" />
          ) : error ? (
            <div className="p-6 bg-red-50 border border-red-200 text-red-800 text-sm">
              Failed to load journal dispatches: {error}
            </div>
          ) : loading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map(n => (
                <div key={n} className="h-72 bg-white border border-[#DCE3E5] animate-shimmer" />
              ))}
            </div>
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
                    <div className="flex items-center gap-3 flex-wrap">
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

                  <div className="lg:col-span-5 bg-[#042A33] text-white p-8 aspect-[4/3] flex flex-col justify-between relative overflow-hidden group">
                    {lead.cover_media?.signed_url && (
                      <img
                        src={lead.cover_media.signed_url}
                        alt={lead.cover_media.alt_text || lead.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-700"
                        loading="eager"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-[#042A33]/45 to-[#042A33]/30" aria-hidden="true" />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="archive-index text-[#10DFE6]">FIELD EDITION</span>
                      {lead.cover_media?.signed_url && (
                        <button
                          type="button"
                          onClick={() => openPhotoInLightbox(lead.id)}
                          className="p-1.5 bg-[#042A33]/70 text-white/80 hover:text-[#10DFE6] transition-colors"
                          aria-label="Open photograph in fullscreen viewer"
                        >
                          <Maximize2 size={14} />
                        </button>
                      )}
                    </div>
                    <div className="relative z-10">
                      <p className="font-quote text-2xl italic text-white/95">“{lead.excerpt}”</p>
                      <p className="archive-index text-white/65 mt-3">{formatDate(lead.entry_date)}</p>
                    </div>
                  </div>
                </article>
              )}

              {/* Asymmetric Masonry Photography Layout */}
              {rest.length > 0 && (
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                  {rest.map((e, i) => (
                    <div key={e.id} className="break-inside-avoid bg-white border border-[#111D20]/10 p-5 relative group">
                      <JournalCard entry={e} index={i} />
                      {e.cover_media?.signed_url && (
                        <button
                          type="button"
                          onClick={() => openPhotoInLightbox(e.id)}
                          className="mt-3 inline-flex items-center gap-1.5 text-[11px] archive-index text-[#006071] hover:text-[#C85524] transition-colors"
                        >
                          <Maximize2 size={12} /> Fullscreen Photo
                        </button>
                      )}
                    </div>
                  ))}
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

      {lightboxIdx !== null && lightboxMedia.length > 0 && (
        <MediaLightbox
          items={lightboxMedia}
          startIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </AppShell>
  )
}
