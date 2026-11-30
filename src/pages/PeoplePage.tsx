import { useState } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { DEMO_MEMBERS, DEMO_DIVISIONS } from '../lib/demoData'
import type { Member } from '../types/database'
import { Link } from 'react-router-dom'
import { Search, ArrowUpRight, X } from 'lucide-react'

export default function PeoplePage() {
  const [query, setQuery] = useState('')
  const [selectedDiv, setSelectedDiv] = useState<string>('all')
  const [previewMember, setPreviewMember] = useState<Member | null>(null)

  const filtered = DEMO_MEMBERS.filter(m => {
    const matchQ = !query ||
      m.full_name.toLowerCase().includes(query.toLowerCase()) ||
      m.role_title.toLowerCase().includes(query.toLowerCase()) ||
      (m.quote && m.quote.toLowerCase().includes(query.toLowerCase()))
    const matchD = selectedDiv === 'all' || m.divisions?.some(d => d.slug === selectedDiv)
    return matchQ && matchD
  })

  return (
    <AppShell>
      <EditorialHero
        title="Committee Directory"
        arabicTitle="أعضاء الهيئة واللجان"
        badge="KIIFAH · Personnel & Divisions"
        subtitle="The people, divisions, and leaders dedicating four months of service to KIIFAH."
        archiveIndex="03 — PEOPLE"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-12">
        {/* ─── DIVISION TABS & SEARCH BAR ─────────────────────────────────────── */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-[#DCE3E5] pb-6">
            {/* Division Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              <button
                onClick={() => setSelectedDiv('all')}
                className={`px-3 py-1.5 text-xs archive-index transition-colors ${
                  selectedDiv === 'all'
                    ? 'bg-[#006071] text-white'
                    : 'bg-white border border-[#DCE3E5] text-[#526266] hover:border-[#006071]/40'
                }`}
              >
                All Divisions ({DEMO_MEMBERS.length})
              </button>
              {DEMO_DIVISIONS.map(d => {
                const count = DEMO_MEMBERS.filter(m => m.divisions?.some(dv => dv.slug === d.slug)).length
                return (
                  <button
                    key={d.slug}
                    onClick={() => setSelectedDiv(d.slug)}
                    className={`px-3 py-1.5 text-xs archive-index transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                      selectedDiv === d.slug
                        ? 'bg-[#006071] text-white'
                        : 'bg-white border border-[#DCE3E5] text-[#526266] hover:border-[#006071]/40'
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
                className="w-full pl-9 pr-3 py-1.5 text-xs border border-[#DCE3E5] rounded-none bg-white focus:outline-none focus:border-[#006071]"
              />
            </div>
          </div>
        </div>

        {/* ─── PERSONNEL ROSTER GRID ──────────────────────────────────────────── */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 border border-[#DCE3E5] bg-white">
            <p className="font-display text-2xl text-[#111D20]">No committee members found</p>
            <p className="text-xs text-[#526266] mt-1">Try resetting the filter or search query.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((m, idx) => (
              <div
                key={m.id}
                className="group bg-white border border-[#DCE3E5] p-6 flex flex-col justify-between hover:border-[#006071] transition-all relative overflow-hidden"
              >
                {m.is_featured && (
                  <div className="absolute top-0 right-0 bg-[#006071] text-[#10DFE6] text-[9px] archive-index px-2.5 py-0.5">
                    EXECUTIVE
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] archive-index text-[#526266]">
                      CADRE REF {String(idx + 1).padStart(3, '0')}
                    </span>
                    <span className="text-[10px] archive-index text-[#10DFE6] bg-[#006071] px-1.5 py-0.5">
                      ACTIVE
                    </span>
                  </div>

                  {/* Portrait Avatar */}
                  <div className="w-20 h-20 bg-[#004652] text-white flex items-center justify-center font-display text-3xl font-light border border-[#006071] select-none">
                    {m.full_name.replace('[DEMO] ', '')[0]}
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-2xl text-[#111D20] group-hover:text-[#006071] transition-colors leading-tight">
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

                {/* Footer Action */}
                <div className="pt-4 mt-6 border-t border-[#DCE3E5] flex items-center justify-between text-xs">
                  <button
                    onClick={() => setPreviewMember(m)}
                    className="text-[#526266] hover:text-[#006071] text-[11px] font-medium"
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
              </div>
            ))}
          </div>
        )}

        {/* ─── QUICK INSPECT MODAL / DRAWER ────────────────────────────────────── */}
        {previewMember && (
          <div
            className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inspect-title"
          >
            <div className="bg-white border border-[#DCE3E5] max-w-lg w-full p-8 space-y-6 relative shadow-2xl">
              <button
                onClick={() => setPreviewMember(null)}
                className="absolute top-4 right-4 text-[#526266] hover:text-[#111D20]"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#006071] text-white flex items-center justify-center font-display text-2xl">
                  {previewMember.full_name[0]}
                </div>
                <div>
                  <span className="text-[10px] archive-index text-[#006071] font-bold block">{previewMember.role_title}</span>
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
                <blockquote className="border-l-2 border-[#F78C28] pl-4 italic text-sm text-[#526266]">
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
    </AppShell>
  )
}
