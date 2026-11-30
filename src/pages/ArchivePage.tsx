import { useState } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { Link } from 'react-router-dom'
import { DEMO_ALBUMS } from '../lib/demoData'
import { archiveDate, formatDate } from '../lib/utils'
import { ArrowUpRight, Search } from 'lucide-react'

export default function ArchivePage() {
  const { settings } = useAuth()
  const avail = settings?.section_visibility?.archive ?? DEFAULT_SECTION_VISIBILITY.archive
  const [catFilter, setCatFilter] = useState('all')
  const [query, setQuery] = useState('')

  const categories = ['all', ...Array.from(new Set(DEMO_ALBUMS.map(a => a.category)))]
  const filtered = DEMO_ALBUMS.filter(a => {
    const matchCat = catFilter === 'all' || a.category === catFilter
    const matchQ = !query || a.title.toLowerCase().includes(query.toLowerCase()) || a.description.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQ
  })

  return (
    <AppShell>
      <EditorialHero
        title="Visual Archive"
        arabicTitle="الأرشيف البصري"
        badge="KIIFAH · Private Documentary Vault"
        archiveIndex="06 — ARCHIVE"
        subtitle="Curated photo rolls and video records, protected by private signed-URL delivery."
      />

      {/* Deep Abyssal Cinematic Vault */}
      <div className="bg-[#042A33] text-white min-h-[65vh] relative overflow-hidden">
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-10 relative z-10">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/15 pb-6">
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <button
                  key={c}
                  onClick={() => setCatFilter(c)}
                  className={`px-3 py-1.5 text-xs archive-index transition-colors ${
                    catFilter === c
                      ? 'bg-[#10DFE6] text-[#042A33] font-bold'
                      : 'border border-white/20 text-white/75 hover:border-[#10DFE6]'
                  }`}
                >
                  {c === 'all' ? 'All Rolls' : c}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative min-w-56 flex-1 md:flex-initial">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
                <input
                  type="search"
                  placeholder="Search archive rolls…"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#004652] border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#10DFE6]"
                />
              </div>
              <ChronicleStatus availability={avail} />
            </div>
          </div>

          {avail === 'coming_later' || avail === 'hidden' ? (
            <SectionPlaceholder availability={avail} sectionName="06 — Archive" />
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-8">
                {filtered.map((a, i) => (
                  <Link
                    key={a.id}
                    to={`/archive/${a.slug}`}
                    className={`group block bg-[#004652]/40 border border-white/15 hover:border-[#10DFE6] transition-all overflow-hidden ${
                      i === 0 ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div className={`${i === 0 ? 'aspect-[21/9]' : 'aspect-[16/9]'} bg-[#006071]/35 p-6 md:p-8 flex flex-col justify-between relative overflow-hidden`}>
                      <img
                        src={a.cover_media?.signed_url || '/images/02-team-working.jpg'}
                        alt={a.cover_media?.alt_text || a.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 group-hover:opacity-75 transition-all duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-[#042A33]/35 to-transparent" aria-hidden="true" />
                      <div className="grain-overlay grain-light" aria-hidden="true" />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="archive-index text-[#10DFE6]">ROLL 0{i + 1} · {a.category}</span>
                        <MapleLeafMotif variant="single" size="xs" opacity={0.65} />
                      </div>
                      <div className="relative z-10 space-y-1">
                        <span className="archive-index text-white/50">{archiveDate(a.album_date)}</span>
                        <h3 className={`font-display ${i === 0 ? 'text-4xl md:text-5xl' : 'text-3xl'} text-white group-hover:text-[#10DFE6] transition-colors`}>
                          {a.title}
                        </h3>
                      </div>
                    </div>
                    <div className="p-5 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <p className="text-white/80">{a.description}</p>
                        <p className="text-white/45 mt-1">{formatDate(a.album_date)}</p>
                      </div>
                      <span className="shrink-0 text-[#10DFE6] inline-flex items-center gap-1 font-semibold uppercase tracking-wider">
                        Open <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {avail === 'ongoing' && (
                <div className="border border-dashed border-white/20 p-10 text-center space-y-2">
                  <p className="font-display text-2xl text-white/90">More rolls are developing</p>
                  <p className="text-xs text-white/60 max-w-md mx-auto">
                    Contributors can upload photos and videos anytime; approved media is curated into private albums here.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </AppShell>
  )
}
