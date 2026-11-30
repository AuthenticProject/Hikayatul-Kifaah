import { useParams, Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import NotFoundPage from './NotFoundPage'
import { ArrowLeft } from 'lucide-react'

interface PageData {
  title: string
  arabicTitle: string
  badge: string
  subtitle: string
  content: React.ReactNode
}

export default function IdentitySubPage() {
  const { slug } = useParams<{ slug: string }>()

  const PAGES: Record<string, PageData> = {
    history: {
      title: 'History & Meaning',
      arabicTitle: 'التاريخ والمعنى',
      badge: 'Identity · Chapter 01',
      subtitle: 'The linguistic root of KIIFAH and our founding purpose as a four-month committee.',
      content: (
        <div className="space-y-10 text-[#526266] leading-relaxed text-base">
          <div className="bg-[#006071] text-white p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] archive-index text-[#10DFE6]">LINGUISTIC ROOTS</span>
              <h2 className="font-display text-3xl md:text-4xl text-white">Al-Kifah (الكفاح)</h2>
              <p className="text-sm text-white/80 max-w-md">
                An Arabic verbal noun denoting sincere, continuous striving, fortitude under responsibility, and perseverance towards noble aspirations.
              </p>
            </div>
            <div className="text-right">
              <p className="font-arabic text-6xl text-[#10DFE6]">كِفَاحٌ</p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-2xl text-[#111D20]">The Founding Purpose</h3>
            <p>
              The KIIFAH committee was established not as an ordinary ceremonial body, but as an intentional fraternity charged with delivering high-impact student programmes, community outreach, and lasting institutional contributions across an intensive four-month operational cycle.
            </p>
            <p>
              Every committee begins with boundless idealism and eventually encounters the realities of exhaustion, deadlines, and conflicting duties. The name <em>KIIFAH</em> was chosen in advance of those difficulties — as an anchor reminding every member that meaningful service requires struggle, and that this struggle itself is what forms unbreakable character.
            </p>
          </div>

          <blockquote className="border-l-3 border-[#10DFE6] pl-6 py-3 italic font-quote text-2xl text-[#111D20] bg-[#F8F8F8]">
            “We measure the value of our time not merely by completed schedules, but by the sincerity of our striving and the permanence of our bond.”
          </blockquote>

          <div className="space-y-4">
            <h3 className="font-display text-2xl text-[#111D20]">The Four-Month Covenant</h3>
            <p>
              Four months is brief in the span of life, yet extraordinary when lived with singular focus. The digital chronicle <em>Hikayatul Kifaah</em> ensures that what was built in sweat and shared laughter remains permanently etched in living memory.
            </p>
          </div>
        </div>
      ),
    },

    logo: {
      title: 'Logo Philosophy & Visual Crest',
      arabicTitle: 'فلسفة الشعار والرمز',
      badge: 'Identity · Chapter 02',
      subtitle: 'Deconstructing the maple leaf emblem, calligraphic masterwork, and visual geometry.',
      content: (
        <div className="space-y-12 text-[#526266] leading-relaxed text-base">
          {/* Official Brand Identity Trio Showcase */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DCE3E5] p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-sm hover:border-[#006071] transition-colors">
              <div className="h-36 flex items-center justify-center">
                <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-28 w-auto object-contain drop-shadow-sm" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] archive-index text-[#006071] font-bold block">01 / MAIN LOGO</span>
                <h3 className="font-display text-xl text-[#111D20]">KIIFAH Main Crest</h3>
                <p className="text-xs text-[#526266] leading-relaxed">The primary official emblem uniting the stylized letter &lsquo;K&rsquo; and the autumn maple leaf.</p>
              </div>
            </div>

            <div className="bg-[#006071] text-white border border-[#004652] p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-sm hover:border-[#10DFE6] transition-colors">
              <div className="h-36 flex items-center justify-center">
                <img src="/branding/khot-lajnah1.png" alt="Khot Lajnah Support Logo" className="h-20 w-auto object-contain invert drop-shadow-sm" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] archive-index text-[#10DFE6] font-bold block">02 / SUPPORT LOGO</span>
                <h3 className="font-display text-xl text-white">Khot Lajnah Calligraphy</h3>
                <p className="text-xs text-white/80 leading-relaxed">The official Arabic calligraphy support mark honoring institutional heritage and Islamic values.</p>
              </div>
            </div>

            <div className="bg-white border border-[#DCE3E5] p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-sm hover:border-[#F78C28] transition-colors">
              <div className="h-36 flex items-center justify-center">
                <img src="/branding/kifaah-text.png" alt="Kifaah Text Effect" className="h-14 w-auto object-contain drop-shadow-sm" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] archive-index text-[#F78C28] font-bold block">03 / TEXT EFFECT</span>
                <h3 className="font-display text-xl text-[#111D20]">Kifaah Text Effect</h3>
                <p className="text-xs text-[#526266] leading-relaxed">The stylized 3D display logotype engineered for bold editorial presence and celebration.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-display text-2xl text-[#111D20]">The Maple Leaf Geometry</h3>
            <p>
              The maple leaf serves as the central silhouette. In botanical life, the maple tree endures heavy seasonal shifts. As its lifecycle nears conclusion, rather than fading into dull decay, the leaf reaches its pinnacle of aesthetic glory — blazing in shades of burnt orange, amber, and deep crimson.
            </p>
            <p>
              In our committee, the maple leaf represents:
            </p>
            <ul className="space-y-3 list-none pl-0">
              <li className="flex items-start gap-3 border-l-2 border-[#006071] pl-4">
                <span className="font-bold text-[#111D20] text-sm shrink-0">Resilience:</span>
                <span className="text-sm">Standing firm through operational storms, administrative stress, and late-night deadlines.</span>
              </li>
              <li className="flex items-start gap-3 border-l-2 border-[#10DFE6] pl-4">
                <span className="font-bold text-[#111D20] text-sm shrink-0">Elegance in Transformation:</span>
                <span className="text-sm">Turning challenges into opportunities for creative expression and personal maturation.</span>
              </li>
              <li className="flex items-start gap-3 border-l-2 border-[#F78C28] pl-4">
                <span className="font-bold text-[#111D20] text-sm shrink-0">Legacy:</span>
                <span className="text-sm">Leaving behind nutrients, documentation, and inspiration for the next generation of leadership.</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#F8F8F8] border border-[#DCE3E5] p-8 flex items-center gap-6">
            <MapleLeafMotif variant="single" size="lg" opacity={0.8} />
            <div className="space-y-1">
              <h4 className="font-display text-xl text-[#111D20]">Brand Asset Notice</h4>
              <p className="text-xs text-[#526266]">
                All assets featured are extracted from the official <code>KIFAAH Branding Pack</code>. Their proportions, geometry, and color balance are preserved across all publication screens.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    manifesto: {
      title: 'The KIIFAH Manifesto',
      arabicTitle: 'وثيقة العهد والبيان',
      badge: 'Identity · Chapter 03',
      subtitle: 'The five articles of digital memory and documentary integrity.',
      content: (
        <div className="space-y-12 text-[#526266] leading-relaxed text-base">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <p className="font-arabic text-3xl text-[#006071]">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
            <h2 className="font-display text-3xl md:text-4xl text-[#111D20]">
              We Strive. We Document. We Remember.
            </h2>
            <p className="text-sm text-[#526266]">
              Adopted by the committee as the guiding philosophy of the chronicle.
            </p>
          </div>

          {/* 5 Articles */}
          <div className="space-y-6">
            {[
              {
                num: 'ARTICLE I',
                title: 'Truth in Documentation',
                body: 'We document reality as it transpired. We record the difficulties, fatigue, and uncertainties as faithfully as the celebrations and completed milestones.',
              },
              {
                num: 'ARTICLE II',
                title: 'Inclusion of Every Contributor',
                body: 'No effort is insignificant. The logistics coordinator who secured equipment at midnight deserves equal reverence as the speaker on stage. The chronicle belongs to the collective.',
              },
              {
                num: 'ARTICLE III',
                title: 'Sanctity of Memory',
                body: 'Photographs, notes, and records are not ephemeral social content to be discarded. They are historical artefacts of human striving, preserved in a private and secure archive.',
              },
              {
                num: 'ARTICLE IV',
                title: 'Living Progression',
                body: 'We do not wait for the end to tell the story. The chronicle breathes with the committee week by week, reflecting our evolving thoughts while our hands are still dirty with work.',
              },
              {
                num: 'ARTICLE V',
                title: 'Perpetual Legacy',
                body: 'When the committee period closes and our titles lapse, this chronicle stands unbroken as a testament: here was a brotherhood that strove with heart, and left nothing undone.',
              },
            ].map(art => (
              <div key={art.num} className="bg-white border border-[#DCE3E5] p-6 space-y-2">
                <span className="text-[10px] archive-index text-[#006071] font-bold block">{art.num}</span>
                <h3 className="font-display text-2xl text-[#111D20]">{art.title}</h3>
                <p className="text-sm text-[#526266] leading-relaxed">{art.body}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#DCE3E5] pt-8 text-center space-y-2">
            <p className="font-display text-xl text-[#111D20]">حِكَايَةُ كِفَاحٍ · 2026 / 2027</p>
            <p className="text-xs archive-index text-[#526266]">SIGNED BY THE GENERAL SECRETARIAT & CADRE</p>
          </div>
        </div>
      ),
    },
  }

  const page = slug ? PAGES[slug] : undefined
  if (!page) return <NotFoundPage />

  return (
    <AppShell>
      <EditorialHero
        title={page.title}
        arabicTitle={page.arabicTitle}
        badge={page.badge}
        subtitle={page.subtitle}
        archiveIndex="02 — IDENTITY"
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 space-y-12">
        <div className="flex items-center justify-between border-b border-[#DCE3E5] pb-4">
          <Link
            to="/identity"
            className="text-xs archive-index text-[#006071] hover:text-[#004652] inline-flex items-center gap-1.5 font-bold"
          >
            <ArrowLeft size={13} /> Return to Identity Index
          </Link>
          <span className="text-xs text-[#526266] font-mono">CHRONICLE REF: {slug?.toUpperCase()}</span>
        </div>

        {page.content}
      </div>
    </AppShell>
  )
}
