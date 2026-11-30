import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { DEMO_PUBLISHED_JOURNAL } from '../lib/demoData'
import { JournalCard } from '../components/editorial/JournalCard'

export default function LegacyPage() {
  const { settings } = useAuth()
  const avail = settings?.section_visibility?.legacy ?? DEFAULT_SECTION_VISIBILITY.legacy
  const hallOfMoments = DEMO_PUBLISHED_JOURNAL.filter(e => e.category === 'hall_of_moments')

  return (
    <AppShell>
      <EditorialHero
        title="Legacy"
        arabicTitle="الإرث"
        badge="KIIFAH · Legacy Chapter"
        archiveIndex="08 — LEGACY"
        subtitle="Final reflections, group photograph, recap video, and digital yearbook."
      />

      <div className="max-w-5xl mx-auto px-6 md:px-12 py-12 space-y-12">
        <div className="flex justify-end">
          <ChronicleStatus availability={avail} />
        </div>

        {avail === 'coming_later' || avail === 'hidden' ? (
          <>
            {/* Beautiful "coming soon" panel — editorial style */}
            <div className="relative overflow-hidden bg-[#042A33] text-white p-10 md:p-16 text-center">
              {/* Grain */}
              <div className="grain-overlay" aria-hidden="true" />

              {/* Large maple silhouette */}
              <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none" aria-hidden="true">
                <svg width="400" height="400" viewBox="0 0 100 100" fill="#10DFE6">
                  <path d="M50 2 L60 14 L74 8 L67 23 L82 20 L78 36 L93 38 L84 52 L98 60 L80 62 L84 76 L68 70 L63 85 L50 76 L37 85 L32 70 L16 76 L20 62 L2 60 L16 52 L7 38 L22 36 L18 20 L33 23 L26 8 L40 14 Z"/>
                </svg>
              </div>

              <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
                <MapleLeafMotif variant="single" size="md" floating opacity={0.7} className="mx-auto" />

                <p className="archive-index text-[#10DFE6]">08 — Legacy Chapter</p>

                <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95]">
                  This Chapter<br />
                  <span className="italic text-[#10DFE6]">Is Yet to Come</span>
                </h2>

                <div className="editorial-rule opacity-30" />

                <blockquote className="font-quote text-xl md:text-2xl italic text-white/80 max-w-lg mx-auto">
                  "The KIIFAH committee is still active. The final group photograph, video recap, and digital yearbook will open when the journey reaches its closing chapter."
                </blockquote>

                <p className="font-arabic text-2xl text-[#10DFE6]/70">الإرث · التُّراث</p>

                <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-white/35">
                  <span className="archive-index">Every committee leaves something behind.</span>
                </div>
              </div>
            </div>

            {/* Teaser cards */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: 'Group Photograph', desc: 'The final gathering, captured before goodbye.', icon: '📸' },
                { label: 'Recap Video',      desc: 'A moving summary of the full committee journey.',  icon: '🎞' },
                { label: 'Digital Yearbook', desc: 'Portraits and words from every member.',           icon: '📖' },
              ].map(item => (
                <div
                  key={item.label}
                  className="border border-dashed border-[#DCE3E5] p-6 text-center space-y-3"
                >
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
            <section>
              <h2 className="font-display text-3xl text-[#111D20] mb-4">Final Group Photograph</h2>
              <div className="aspect-video bg-[#042A33] border border-[#DCE3E5] flex items-center justify-center relative overflow-hidden">
                <img
                  src="/images/08-empty-venue.jpg"
                  alt="Empty auditorium awaiting the final gathering"
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                  loading="lazy"
                />
                <p className="font-quote text-xl text-white/80 italic relative z-10">The final group photograph will appear here.</p>
              </div>
            </section>

            <div className="editorial-rule" />

            <section>
              <h2 className="font-display text-3xl text-[#111D20] mb-4">Recap Video</h2>
              <div className="aspect-video bg-[#111D20] flex items-center justify-center relative overflow-hidden">
                <img
                  src="/images/09-stage-preparation.jpg"
                  alt="Stage lighting preparation"
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                  loading="lazy"
                />
                <p className="font-quote text-xl text-white/80 italic relative z-10">The committee recap video will be embedded here.</p>
              </div>
            </section>

            {hallOfMoments.length > 0 && (
              <>
                <div className="editorial-rule" />
                <section>
                  <h2 className="font-display text-3xl text-[#111D20] mb-6">Hall of Moments</h2>
                  <div className="grid md:grid-cols-2 gap-8">
                    {hallOfMoments.map((e, i) => <JournalCard key={e.id} entry={e} index={i} />)}
                  </div>
                </section>
              </>
            )}

            <section className="text-center py-12">
              <p className="font-arabic text-[#006071] text-3xl mb-3">حِكَايَةُ كِفَاحٍ</p>
              <blockquote className="font-quote text-3xl text-[#111D20] italic max-w-xl mx-auto">
                "Every struggle has a story worth remembering."
              </blockquote>
              <p className="text-[#526266] text-xs archive-index mt-3">KIIFAH · LIVING CHRONICLE</p>
            </section>
          </div>
        )}
      </div>
    </AppShell>
  )
}
