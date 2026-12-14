import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppShell } from '../components/layout/AppShell'
import { usePeopleDirectory } from '../lib/useChronicleData'
import type { Member } from '../types/database'
import { ArrowUpRight, Search, Sparkles, Users } from 'lucide-react'

const PORTRAIT_ACCENTS = ['#10DFE6', '#F78C28', '#D9681E', '#F2B84B']

export default function PeoplePage() {
  const [query, setQuery] = useState('')
  const [selectedDiv, setSelectedDiv] = useState<string>('all')
  const [spotlight, setSpotlight] = useState<Member | null>(null)
  const { members, divisions, loading, error } = usePeopleDirectory()

  const filtered = members.filter(m => {
    const matchQ =
      !query ||
      m.full_name.toLowerCase().includes(query.toLowerCase()) ||
      m.role_title.toLowerCase().includes(query.toLowerCase()) ||
      (m.quote && m.quote.toLowerCase().includes(query.toLowerCase()))
    const matchD = selectedDiv === 'all' || m.divisions?.some(d => d.slug === selectedDiv)
    return matchQ && matchD
  })

  const activeMember = spotlight && filtered.some(m => m.id === spotlight.id)
    ? spotlight
    : filtered[0] ?? null

  return (
    <AppShell>
      {/* ─── CHARACTER SELECTION STAGE ────────────────────────────────────────── */}
      <section className="bg-[#042A33] text-white min-h-[85vh] relative overflow-hidden">
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 relative z-10 space-y-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div className="space-y-2">
              <span className="font-mono text-xs tracking-[0.28em] text-[#F78C28] uppercase flex items-center gap-2">
                <Users size={14} /> THE CHARACTERS · COMMITTEE ROSTER
              </span>
              <h1 className="font-display text-5xl sm:text-7xl leading-[0.9]">
                Voices of <span className="italic text-[#10DFE6]">Kifaah</span>
              </h1>
              <p className="font-arabic text-2xl text-[#10DFE6]/75" lang="ar">أعضاء الهيئة واللجان</p>
            </div>

            <div className="relative w-full md:w-72">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45" />
              <input
                type="search"
                placeholder="Find character, role, or quote…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-white/5 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[#10DFE6]"
              />
            </div>
          </div>

          {/* Division Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedDiv('all')}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors whitespace-nowrap ${
                selectedDiv === 'all'
                  ? 'bg-[#10DFE6] text-[#042A33] border-[#10DFE6] font-bold'
                  : 'border-white/20 text-white/75 hover:border-[#10DFE6]/50'
              }`}
            >
              All ({members.length})
            </button>
            {divisions.map(d => (
              <button
                key={d.slug}
                type="button"
                onClick={() => setSelectedDiv(d.slug)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors whitespace-nowrap ${
                  selectedDiv === d.slug
                    ? 'bg-[#F78C28] text-white border-[#F78C28] font-bold'
                    : 'border-white/20 text-white/75 hover:border-[#F78C28]/50'
                }`}
              >
                {d.name.replace('[DEMO] ', '')}
              </button>
            ))}
          </div>

          {error ? (
            <div className="p-6 bg-red-950/60 border border-red-400/40 text-red-100 text-sm">
              Failed to load committee characters: {error}
            </div>
          ) : loading ? (
            <div className="grid lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 h-[480px] bg-white/5 animate-pulse" />
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map(n => <div key={n} className="h-56 bg-white/5 animate-pulse" />)}
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 border border-dashed border-white/20 text-center space-y-2">
              <p className="font-display text-2xl text-white">No characters match this filter</p>
              <button
                type="button"
                onClick={() => { setQuery(''); setSelectedDiv('all') }}
                className="text-xs font-mono text-[#10DFE6] underline"
              >
                Reset roster filter
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left — Interactive Character Spotlight Dossier */}
              {activeMember && (
                <motion.div
                  key={activeMember.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                  className="lg:col-span-5 lg:sticky lg:top-24 bg-[#004652]/70 border border-[#10DFE6]/35 overflow-hidden shadow-2xl"
                >
                  <div className="aspect-[4/5] relative bg-[#042A33] overflow-hidden">
                    {activeMember.portrait_media?.signed_url ? (
                      <img
                        src={activeMember.portrait_media.signed_url}
                        alt={activeMember.full_name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#006071] to-[#042A33]">
                        <span className="font-display text-8xl text-[#10DFE6]/80">
                          {activeMember.full_name.replace('[DEMO] ', '')[0]}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-[#042A33]/25 to-transparent" />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                      {activeMember.is_featured && (
                        <span className="px-2.5 py-1 bg-[#F78C28] text-white font-mono text-[10px] uppercase tracking-wider inline-flex items-center gap-1">
                          <Sparkles size={10} /> Executive
                        </span>
                      )}
                      {activeMember.divisions?.map(d => (
                        <span key={d.slug} className="px-2.5 py-1 bg-[#042A33]/85 border border-white/20 text-[#10DFE6] font-mono text-[10px] uppercase">
                          {d.name.replace('[DEMO] ', '')}
                        </span>
                      ))}
                    </div>
                    <div className="absolute bottom-5 left-6 right-6">
                      <p className="font-mono text-xs text-[#F78C28] uppercase tracking-widest">{activeMember.role_title}</p>
                      <h2 className="font-display text-3xl md:text-4xl text-white mt-0.5">
                        {activeMember.full_name.replace('[DEMO] ', '')}
                      </h2>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    {activeMember.quote && (
                      <blockquote className="font-quote text-lg italic text-white/90 border-l-2 border-[#10DFE6] pl-4">
                        “{activeMember.quote}”
                      </blockquote>
                    )}
                    {activeMember.bio && (
                      <p className="text-xs text-white/70 leading-relaxed line-clamp-3">{activeMember.bio}</p>
                    )}
                    <Link
                      to={`/people/${activeMember.id}`}
                      className="inline-flex items-center justify-between w-full px-5 py-3 bg-[#10DFE6] hover:bg-white text-[#042A33] text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>Open Full Character Profile</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              )}

              {/* Right — Expressive Character Portrait Grid */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
                {filtered.map((m, idx) => {
                  const isSelected = activeMember?.id === m.id
                  const accent = PORTRAIT_ACCENTS[idx % PORTRAIT_ACCENTS.length]
                  return (
                    <div
                      key={m.id}
                      onMouseEnter={() => setSpotlight(m)}
                      onClick={() => setSpotlight(m)}
                      className={`group cursor-pointer border transition-all duration-300 overflow-hidden bg-[#004652]/40 ${
                        isSelected
                          ? 'border-[#10DFE6] shadow-[0_0_24px_rgba(16,223,230,0.18)]'
                          : 'border-white/15 hover:border-white/45'
                      }`}
                    >
                      <div className="aspect-[4/3] relative overflow-hidden bg-[#042A33]">
                        {m.portrait_media?.signed_url ? (
                          <img
                            src={m.portrait_media.signed_url}
                            alt={m.full_name}
                            className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#006071]/50">
                            <span className="font-display text-5xl text-white/70">
                              {m.full_name.replace('[DEMO] ', '')[0]}
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-transparent to-transparent" />
                        <span
                          className="absolute top-3 left-3 font-mono text-[10px] px-2 py-0.5 bg-[#042A33]/80"
                          style={{ color: accent }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <Link
                          to={`/people/${m.id}`}
                          onClick={e => e.stopPropagation()}
                          aria-label={`View ${m.full_name}`}
                          className="absolute top-3 right-3 w-8 h-8 bg-[#042A33]/80 border border-white/20 flex items-center justify-center text-white hover:bg-[#10DFE6] hover:text-[#042A33] transition-colors"
                        >
                          <ArrowUpRight size={14} />
                        </Link>
                      </div>

                      <div className="p-4 space-y-1">
                        <h3 className="font-display text-xl text-white group-hover:text-[#10DFE6] transition-colors">
                          {m.full_name.replace('[DEMO] ', '')}
                        </h3>
                        <p className="font-mono text-[11px] text-white/60 uppercase tracking-wider">{m.role_title}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </AppShell>
  )
}
