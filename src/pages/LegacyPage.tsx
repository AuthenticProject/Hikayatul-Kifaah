import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { ChronicleStatus } from '../components/editorial/ChronicleStatus'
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
          <SectionPlaceholder
            availability={avail}
            sectionName="08 — Legacy"
            customTitle="This chapter is yet to come"
            customSubtitle="The KIIFAH committee is still active. The final group photograph, video recap, and digital yearbook will open when the journey reaches its closing chapter."
          />
        ) : (
          <div className="space-y-16">
            <section>
              <h2 className="font-display text-3xl text-[#111D20] mb-4">Final Group Photograph</h2>
              <div className="aspect-video bg-gradient-to-br from-[#006071]/10 to-[#10DFE6]/10 rounded-sm border border-[#DCE3E5] flex items-center justify-center">
                <p className="font-quote text-xl text-[#526266]/70 italic">The final group photograph will appear here.</p>
              </div>
            </section>

            <div className="editorial-rule" />

            <section>
              <h2 className="font-display text-3xl text-[#111D20] mb-4">Recap Video</h2>
              <div className="aspect-video bg-[#111D20] rounded-sm flex items-center justify-center">
                <p className="font-quote text-xl text-white/50 italic">The committee recap video will be embedded here.</p>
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
                “Every struggle has a story worth remembering.”
              </blockquote>
              <p className="text-[#526266] text-xs archive-index mt-3">KIIFAH · LIVING CHRONICLE</p>
            </section>
          </div>
        )}
      </div>
    </AppShell>
  )
}
