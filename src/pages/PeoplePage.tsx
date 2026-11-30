import { useState } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { usePeopleDirectory } from '../lib/useChronicleData'
import type { Member } from '../types/database'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, ArrowUpRight, X } from 'lucide-react'

const AVATAR_PALETTE = ['#006071', '#C85524', '#13293D', '#D9681E', '#004652', '#042A33']

export default function PeoplePage() {
  const [query, setQuery] = useState('')
  const [selectedDiv, setSelectedDiv] = useState<string>('all')
  const [tier, setTier] = useState<'all' | 'executive' | 'cadre'>('all')
  const [previewMember, setPreviewMember] = useState<Member | null>(null)
  const { members, divisions, loading, error } = usePeopleDirectory()

  const filtered = members.filter(m => {
    const matchQ = !query ||
      m.full_name.toLowerCase().includes(query.toLowerCase()) ||
      m.role_title.toLowerCase().includes(query.toLowerCase()) ||
      (m.quote && m.quote.toLowerCase().includes(query.toLowerCase()))
    const matchD = selectedDiv === 'all' || m.divisions?.some(d => d.slug === selectedDiv)
    const matchTier = tier === 'all' || (tier === 'executive' ? m.is_featured : !m.is_featured)
    return matchQ && matchD && matchTier
  })

  const leadMember = filtered[0]
  const secondaryMembers = filtered.slice(1, 3)
  const restMembers = filtered.slice(3)

  return (
    <AppShell>
      <EditorialHero
        title="Committee Directory"
        arabicTitle="أعضاء الهيئة واللجان"
        badge="KIIFAH · Personnel & Divisions"
        subtitle="The people, divisions, and leaders dedicating four months of service to KIIFAH."
        archiveIndex="03 — PEOPLE"
        accentColor="#F78C28"
      />

      <div className="bg-[#F4EFE6] min-h-[65vh] paper-texture relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-12 relative z-10">
          {/* ─── DIVISION TABS & SEARCH BAR ─────────────────────────────────────── */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-[#111D20]/15 pb-6">
              {/* Division Filters */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                <button
                  onClick={() => setSelectedDiv('all')}
                  className={`px-3 py-1.5 text-xs archive-index transition-colors ${
                    selectedDiv === 'all'
                      ? 'bg-[#C85524] text-white'
                      : 'bg-white border border-[#DCE3E5] text-[#526266] hover:border-[#C85524]/40'
                  }`}
                >
                  All Divisions ({members.length})
                </button>
                {divisions.map(d => {
                  const count = members.filter(m => m.divisions?.some(dv => dv.slug === d.slug)).length
                  return (
                    <button
                      key={d.slug}
                      onClick={() => setSelectedDiv(d.slug)}
                      className={`px-3 py-1.5 text-xs archive-index transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                        selectedDiv === d.slug
                          ? 'bg-[#C85524] text-white'
                          : 'bg-white border border-[#DCE3E5] text-[#526266] hover:border-[#C85524]/40'
                      }`}
                    >
                      <span>{d.name.replace('[DEMO] ', '')}</span>
                      <span className="opacity-60 text-[9px]">({count})</span>
                    </button>
                  )
                })}
              </div>

              {/* Search Input */}
              <div className="relative min-w-64">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#526266]" />
                <input
                  type="search"
                  placeholder="Search member, role, or quote…"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs border border-[#DCE3E5] rounded-none bg-white focus:outline-none focus:border-[#C85524]"
                />
              </div>
            </div>

            {/* Organizational Hierarchy Tier Filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="archive-index text-[#526266] mr-1">HIERARCHY:</span>
              {([
                { key: 'all', label: 'All Cadre' },
                { key: 'executive', label: 'Executive Board' },
                { key: 'cadre', label: 'Division Leads & Members' },
              ] as const).map(item => (
                <button
                  key={item.key}
                  onClick={() => setTier(item.key)}
                  className={`px-3 py-1 text-[11px] archive-index transition-colors ${
                    tier === item.key
                      ? 'bg-[#006071] text-white'
                      : 'bg-white/80 border border-[#DCE3E5] text-[#526266] hover:border-[#006071]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* ─── ASYMMETRIC PERSONNEL ROSTER ─────────────────────────────────────── */}
          {error ? (
            <div className="p-6 bg-red-50 border border-red-200 text-red-800 text-sm">
              Failed to load committee directory: {error}
            </div>
          ) : loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(n => (
                <div key={n} className="h-64 bg-white border border-[#DCE3E5] animate-shimmer" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 border border-[#DCE3E5] bg-white">
              <p className="font-display text-2xl text-[#111D20]">No committee members found</p>
              <p className="text-xs text-[#526266] mt-1">Try resetting the filter or search query.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Top Asymmetric Row: 1 Featured Large + 2 Medium */}
              <div className="grid lg:grid-cols-12 gap-6 items-stretch">
                {leadMember && (
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25 }}
                    className="lg:col-span-6 bg-white border border-[#111D20]/15 hover:border-[#C85524] p-8 md:p-10 flex flex-col justify-between relative transition-colors"
                  >
                    <div className="tape" aria-hidden="true" />
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="archive-index text-[#C85524] font-semibold">CADRE REF 001 · SPOTLIGHT</span>
                        <span className="stamp text-[#006071]">ACTIVE</span>
                      </div>

                      <div className="flex items-center gap-5">
                        {leadMember.portrait_media?.signed_url ? (
                          <img
                            src={leadMember.portrait_media.signed_url}
                            alt={leadMember.full_name}
                            className="w-24 h-24 object-cover object-top border border-[#111D20]/15 shrink-0"
                            loading="lazy"
                          />
                        ) : (
                          <div
                            className="w-24 h-24 text-white flex items-center justify-center font-display text-4xl shrink-0"
                            style={{ backgroundColor: AVATAR_PALETTE[0] }}
                          >
                            {leadMember.full_name.replace('[DEMO] ', '')[0]}
                          </div>
                        )}
                        <div className="space-y-1">
                          <h3 className="font-display text-3xl md:text-4xl text-[#111D20] leading-tight">
                            <Link to={`/people/${leadMember.id}`} className="hover:text-[#C85524] transition-colors">
                              {leadMember.full_name}
                            </Link>
                          </h3>
                          {leadMember.arabic_name && (
                            <p className="font-arabic text-lg text-[#006071]">{leadMember.arabic_name}</p>
                          )}
                          <p className="text-xs font-semibold text-[#526266] tracking-wide">{leadMember.role_title}</p>
                        </div>
                      </div>

                      {leadMember.quote && (
                        <blockquote className="font-quote text-2xl text-[#111D20] italic border-l-2 border-[#C85524] pl-5 leading-snug">
                          “{leadMember.quote}”
                        </blockquote>
                      )}

                      {leadMember.bio && (
                        <p className="text-sm text-[#526266] leading-relaxed">{leadMember.bio}</p>
                      )}
                    </div>

                    <div className="pt-6 mt-6 border-t border-[#DCE3E5] flex items-center justify-between text-xs">
                      <button
                        onClick={() => setPreviewMember(leadMember)}
                        className="text-[#526266] hover:text-[#C85524] font-medium"
                      >
                        Quick Inspect
                      </button>
                      <Link
                        to={`/people/${leadMember.id}`}
                        className="text-[#006071] hover:text-[#C85524] font-semibold flex items-center gap-1"
                      >
                        Full Profile <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  </motion.div>
                )}

                {secondaryMembers.length > 0 && (
                  <div className="lg:col-span-6 grid sm:grid-cols-2 gap-6">
                    {secondaryMembers.map((m, idx) => (
                      <motion.div
                        key={m.id}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.25 }}
                        className="bg-white border border-[#111D20]/12 hover:border-[#C85524] p-6 flex flex-col justify-between transition-colors relative"
                      >
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <span className="text-[10px] archive-index text-[#526266]">
                              CADRE REF {String(idx + 2).padStart(3, '0')}
                            </span>
                            {m.is_featured && (
                              <span className="bg-[#006071] text-[#10DFE6] text-[9px] archive-index px-2 py-0.5">
                                EXECUTIVE
                              </span>
                            )}
                          </div>

                          <div
                            className="w-16 h-16 text-white flex items-center justify-center font-display text-3xl select-none"
                            style={{ backgroundColor: AVATAR_PALETTE[(idx + 1) % AVATAR_PALETTE.length] }}
                          >
                            {m.full_name.replace('[DEMO] ', '')[0]}
                          </div>

                          <div className="space-y-1">
                            <h3 className="font-display text-2xl text-[#111D20] hover:text-[#C85524] transition-colors leading-tight">
                              <Link to={`/people/${m.id}`}>{m.full_name}</Link>
                            </h3>
                            {m.arabic_name && (
                              <p className="font-arabic text-sm text-[#006071]">{m.arabic_name}</p>
                            )}
                            <p className="text-xs font-semibold text-[#526266]">{m.role_title}</p>
                          </div>

                          {m.quote && (
                            <p className="font-quote text-base text-[#526266] italic border-l-2 border-[#10DFE6] pl-3 leading-snug">
                              “{m.quote}”
                            </p>
                          )}
                        </div>

                        <div className="pt-4 mt-5 border-t border-[#DCE3E5] flex items-center justify-between text-xs">
                          <button
                            onClick={() => setPreviewMember(m)}
                            className="text-[#526266] hover:text-[#C85524] text-[11px] font-medium"
                          >
                            Quick Inspect
                          </button>
                          <Link
                            to={`/people/${m.id}`}
                            className="text-[#006071] font-semibold flex items-center gap-1 hover:underline"
                          >
                            Profile <ArrowUpRight size={12} />
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Remaining Cadre */}
              {restMembers.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {restMembers.map((m, idx) => (
                    <motion.div
                      key={m.id}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="group bg-white border border-[#DCE3E5] p-6 flex flex-col justify-between hover:border-[#C85524] transition-all relative overflow-hidden"
                    >
                      {m.is_featured && (
                        <div className="absolute top-0 right-0 bg-[#006071] text-[#10DFE6] text-[9px] archive-index px-2.5 py-0.5">
                          EXECUTIVE
                        </div>
                      )}

                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <span className="text-[10px] archive-index text-[#526266]">
                            CADRE REF {String(idx + 4).padStart(3, '0')}
                          </span>
                          <span className="text-[10px] archive-index text-[#10DFE6] bg-[#006071] px-1.5 py-0.5">
                            ACTIVE
                          </span>
                        </div>

                        <div
                          className="w-16 h-16 text-white flex items-center justify-center font-display text-3xl select-none"
                          style={{ backgroundColor: AVATAR_PALETTE[(idx + 3) % AVATAR_PALETTE.length] }}
                        >
                          {m.full_name.replace('[DEMO] ', '')[0]}
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-display text-2xl text-[#111D20] group-hover:text-[#C85524] transition-colors leading-tight">
                            <Link to={`/people/${m.id}`}>{m.full_name}</Link>
                          </h3>
                          {m.arabic_name && (
                            <p className="font-arabic text-sm text-[#006071]">{m.arabic_name}</p>
                          )}
                          <p className="text-xs font-semibold text-[#526266] tracking-wide pt-0.5">
                            {m.role_title}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {m.divisions?.map(d => (
                            <span key={d.id} className="text-[10px] archive-index px-2 py-0.5 bg-[#F8F8F8] border border-[#DCE3E5] text-[#526266]">
                              {d.name.replace('[DEMO] ', '')}
                            </span>
                          ))}
                        </div>

                        {m.quote && (
                          <p className="text-xs text-[#526266] italic border-l-2 border-[#10DFE6] pl-3 leading-relaxed pt-1">
                            “{m.quote}”
                          </p>
                        )}
                      </div>

                      <div className="pt-4 mt-6 border-t border-[#DCE3E5] flex items-center justify-between text-xs">
                        <button
                          onClick={() => setPreviewMember(m)}
                          className="text-[#526266] hover:text-[#C85524] text-[11px] font-medium"
                        >
                          Quick Inspect
                        </button>
                        <Link
                          to={`/people/${m.id}`}
                          className="text-[#006071] font-semibold flex items-center gap-1 hover:underline"
                        >
                          Full Profile <ArrowUpRight size={12} />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ─── QUICK INSPECT MODAL / BOTTOM SHEET ──────────────────────────────── */}
          {previewMember && (
            <div
              className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center sm:p-4 backdrop-blur-xs"
              role="dialog"
              aria-modal="true"
              aria-labelledby="inspect-title"
              onClick={() => setPreviewMember(null)}
            >
              <div
                className="bg-white border border-[#DCE3E5] max-w-lg w-full p-8 space-y-6 relative shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <button
                  onClick={() => setPreviewMember(null)}
                  className="absolute top-4 right-4 text-[#526266] hover:text-[#111D20]"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#006071] text-white flex items-center justify-center font-display text-2xl">
                    {previewMember.full_name.replace('[DEMO] ', '')[0]}
                  </div>
                  <div>
                    <span className="text-[10px] archive-index text-[#C85524] font-bold block">{previewMember.role_title}</span>
                    <h3 id="inspect-title" className="font-display text-2xl text-[#111D20]">{previewMember.full_name}</h3>
                    {previewMember.arabic_name && (
                      <p className="font-arabic text-sm text-[#526266]">{previewMember.arabic_name}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2 text-sm text-[#526266]">
                  <p className="font-semibold text-xs text-[#111D20] archive-index">ASSIGNED DIVISIONS</p>
                  <div className="flex flex-wrap gap-2">
                    {previewMember.divisions?.map(d => (
                      <span key={d.id} className="text-xs px-2.5 py-1 bg-[#F8F8F8] border border-[#DCE3E5] text-[#111D20]">
                        {d.name} {d.arabic_name && `(${d.arabic_name})`}
                      </span>
                    ))}
                  </div>
                </div>

                {previewMember.bio && (
                  <div className="space-y-1 text-sm text-[#526266]">
                    <p className="font-semibold text-xs text-[#111D20] archive-index">BIOGRAPHY & CONTRIBUTIONS</p>
                    <p className="leading-relaxed">{previewMember.bio}</p>
                  </div>
                )}

                {previewMember.quote && (
                  <blockquote className="font-quote border-l-2 border-[#F78C28] pl-4 italic text-lg text-[#111D20]">
                    “{previewMember.quote}”
                  </blockquote>
                )}

                <div className="pt-4 border-t border-[#DCE3E5] flex justify-between items-center">
                  <Link
                    to={`/people/${previewMember.id}`}
                    className="px-4 py-2 bg-[#006071] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#004652] transition-colors"
                  >
                    View Full Profile
                  </Link>
                  <button
                    onClick={() => setPreviewMember(null)}
                    className="text-xs text-[#526266] hover:text-[#111D20]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
