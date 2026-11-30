import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { JournalCard } from '../components/editorial/JournalCard'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { useActivities, useJournalEntries, useMemoryWall, usePeopleDirectory } from '../lib/useChronicleData'
import { ArrowUpRight, Eye } from 'lucide-react'

export default function LegacyPage() {
  const { settings, isEditor } = useAuth()
  const avail = settings?.section_visibility?.legacy ?? DEFAULT_SECTION_VISIBILITY.legacy
  const [previewYearbook, setPreviewYearbook] = useState(false)

  const { members, divisions } = usePeopleDirectory()
  const { data: activities } = useActivities(false)
  const { data: journals } = useJournalEntries(false)
  const { entries: memories } = useMemoryWall(false)

  const memorableMoments = journals.filter(e => e.category === 'hall_of_moments' || e.is_featured)
  const showYearbook = (avail !== 'coming_later' && avail !== 'hidden') || previewYearbook

  return (
    <AppShell>
      <EditorialHero
        title="Legacy & Digital Yearbook"
        arabicTitle="الإرث والكتاب السنوي"
        badge="KIIFAH · Legacy Chapter"
        archiveIndex="08 — LEGACY"
        subtitle="Committee statistics, member portraits, memorable moments, and the final retrospective."
      />

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {isEditor && (avail === 'coming_later' || avail === 'hidden') ? (
            <button
              type="button"
              onClick={() => setPreviewYearbook(v => !v)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs archive-index border border-[#006071]/30 text-[#006071] hover:bg-[#006071] hover:text-white transition-colors"
            >
              <Eye size={13} />
              {previewYearbook ? 'Hide Yearbook Preview' : 'Preview Digital Yearbook (Editor)'}
            </button>
          ) : <div />}
          <ChronicleStatus availability={avail} />
        </div>

        {!showYearbook ? (
          <>
            <div className="relative overflow-hidden bg-[#042A33] text-white p-10 md:p-16 text-center">
              <div className="grain-overlay" aria-hidden="true" />

              <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none" aria-hidden="true">
                <svg width="400" height="400" viewBox="0 0 100 100" fill="#10DFE6">
                  <path d="M50 2 L60 14 L74 8 L67 23 L82 20 L78 36 L93 38 L84 52 L98 60 L80 62 L84 76 L68 70 L63 85 L50 76 L37 85 L32 70 L16 76 L20 62 L2 60 L16 52 L7 38 L22 36 L18 20 L33 23 L26 8 L40 14 Z"/>
                </svg>
              </div>

              <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
                <MapleLeafMotif variant="single" size="md" floating opacity={0.7} className="mx-auto" />
                <p className="archive-index text-[#10DFE6]">08 — Legacy &amp; Yearbook</p>
                <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95]">
                  This Chapter<br />
                  <span className="italic text-[#10DFE6]">Is Yet to Come</span>
                </h2>
                <div className="editorial-rule opacity-30" />
                <blockquote className="font-quote text-xl md:text-2xl italic text-white/80 max-w-lg mx-auto">
                  "The KIIFAH committee is still active. The final group photograph, video recap, and digital yearbook will open when the journey reaches its closing chapter."
                </blockquote>
                <p className="font-arabic text-2xl text-[#10DFE6]/70">الإرث · التُّراث</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: 'Group Photograph', desc: 'The final gathering, captured before goodbye.', icon: '📸' },
                { label: 'Recap Video',      desc: 'A moving summary of the full committee journey.',  icon: '🎞' },
                { label: 'Digital Yearbook', desc: 'Portraits, statistics, and words from every member.', icon: '📖' },
              ].map(item => (
                <div key={item.label} className="border border-dashed border-[#DCE3E5] p-6 text-center space-y-3">
                  <div className="text-3xl" aria-hidden="true">{item.icon}</div>
                  <h3 className="font-display text-xl text-[#111D20]">{item.label}</h3>
                  <p className="text-sm text-[#526266] leading-relaxed">{item.desc}</p>
                  <span className="inline-block archive-index text-[#006071] border border-[#006071]/25 px-3 py-1">
                    Coming Soon
                  </span>
                </div>
              ))}
            </div>

            <SectionPlaceholder
              availability={avail}
              sectionName="08 — Legacy"
              customTitle="The story is still being written"
              customSubtitle="Return here when the committee completes its mandate."
            />
          </>
        ) : (
          <div className="space-y-16">
            {/* 1. Committee Statistics */}
            <section className="bg-[#042A33] text-white p-8 md:p-12 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
                <span className="archive-index text-[#10DFE6]">01 · COMMITTEE IN NUMBERS</span>
                <span className="archive-index text-white/50">MANDATE 2026–2027</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {[
                  { value: members.length, label: 'Committee Members' },
                  { value: divisions.length, label: 'Divisions' },
                  { value: activities.length, label: 'Activities' },
                  { value: journals.length, label: 'Dispatches' },
                  { value: memories.length, label: 'Approved Memories' },
                ].map(stat => (
                  <div key={stat.label} className="border-l border-white/15 pl-4">
                    <p className="font-display text-4xl text-[#10DFE6]">{stat.value}</p>
                    <p className="archive-index text-white/60 text-[10px] mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 2. Member Directory & Portraits */}
            <section className="space-y-6">
              <div className="flex items-end justify-between border-b border-[#DCE3E5] pb-3">
                <div>
                  <span className="archive-index text-[#006071]">02 · YEARBOOK PORTRAITS</span>
                  <h2 className="font-display text-3xl text-[#111D20] mt-1">Committee Cadre</h2>
                </div>
                <Link to="/people" className="archive-index text-[#006071] inline-flex items-center gap-1 hover:underline">
                  Full Directory <ArrowUpRight size={13} />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {members.map(m => (
                  <Link
                    key={m.id}
                    to={`/people/${m.id}`}
                    className="group bg-white border border-[#DCE3E5] hover:border-[#006071] p-5 space-y-3 transition-colors"
                  >
                    {m.portrait_media?.signed_url ? (
                      <div className="aspect-[3/4] overflow-hidden bg-[#042A33]">
                        <img
                          src={m.portrait_media.signed_url}
                          alt={m.full_name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[3/4] bg-[#006071] text-white flex items-center justify-center font-display text-5xl">
                        {m.full_name.replace('[DEMO] ', '')[0]}
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-xl text-[#111D20] group-hover:text-[#006071] transition-colors">
                        {m.full_name}
                      </h3>
                      <p className="text-xs text-[#526266]">{m.role_title}</p>
                      {m.quote && (
                        <p className="font-quote text-sm italic text-[#526266] mt-2 line-clamp-2">“{m.quote}”</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 3. Memorable Moments */}
            {memorableMoments.length > 0 && (
              <section className="space-y-6">
                <div className="border-b border-[#DCE3E5] pb-3">
                  <span className="archive-index text-[#C85524]">03 · MEMORABLE MOMENTS</span>
                  <h2 className="font-display text-3xl text-[#111D20] mt-1">Hall of Moments &amp; Featured Stories</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {memorableMoments.map((e, i) => <JournalCard key={e.id} entry={e} index={i} />)}
                </div>
              </section>
            )}

            {/* 4. Final Group Photograph & Retrospective */}
            <section className="space-y-6">
              <div className="border-b border-[#DCE3E5] pb-3">
                <span className="archive-index text-[#006071]">04 · FINAL RETROSPECTIVE</span>
                <h2 className="font-display text-3xl text-[#111D20] mt-1">Final Group Photograph &amp; Recap</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="aspect-video bg-[#042A33] border border-[#DCE3E5] flex items-center justify-center relative overflow-hidden">
                  <img
                    src="/images/08-empty-venue.jpg"
                    alt="Empty auditorium awaiting the final gathering"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                    loading="lazy"
                  />
                  <p className="font-quote text-xl text-white/85 italic relative z-10 px-6 text-center">
                    Final group photograph slot — ready for closing ceremony upload.
                  </p>
                </div>
                <div className="aspect-video bg-[#111D20] border border-[#DCE3E5] flex items-center justify-center relative overflow-hidden">
                  <img
                    src="/images/09-stage-preparation.jpg"
                    alt="Stage lighting preparation"
                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                    loading="lazy"
                  />
                  <p className="font-quote text-xl text-white/85 italic relative z-10 px-6 text-center">
                    Committee recap video slot — ready for closing ceremony embed.
                  </p>
                </div>
              </div>
            </section>

            <section className="text-center py-10">
              <p className="font-arabic text-[#006071] text-3xl mb-3">حِكَايَةُ كِفَاحٍ</p>
              <blockquote className="font-quote text-3xl text-[#111D20] italic max-w-xl mx-auto">
                "Every struggle has a story worth remembering."
              </blockquote>
              <p className="text-[#526266] text-xs archive-index mt-3">KIIFAH · DIGITAL YEARBOOK</p>
            </section>
          </div>
        )}
      </div>
    </AppShell>
  )
}
