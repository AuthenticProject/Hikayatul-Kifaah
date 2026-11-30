import { useState } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy } from 'lucide-react'

const COLOR_SWATCHES = [
  {
    name: 'Deep Turquoise',
    hex: '#006071',
    role: 'Primary Identity & Gravitas',
    desc: 'The foundational tone of KIIFAH. Symbolizes depth, steadfast purpose, and commitment.',
    lightText: true,
  },
  {
    name: 'Bright Cyan',
    hex: '#10DFE6',
    role: 'Vibrancy & Clarity',
    desc: 'Electric accent indicating youthful energy, clarity of thought, and forward momentum.',
    lightText: false,
  },
  {
    name: 'Warm Orange',
    hex: '#F78C28',
    role: 'Warmth & Action',
    desc: 'The spark of human connection, warmth of camaraderie, and dedication to service.',
    lightText: true,
  },
  {
    name: 'Burnt Orange',
    hex: '#D9681E',
    role: 'Resilience & Maturity',
    desc: 'Autumn tone echoing the mature maple leaf, representing perseverance through challenge.',
    lightText: true,
  },
  {
    name: 'Off White',
    hex: '#F8F8F8',
    role: 'Negative Space & Canvas',
    desc: 'Editorial breathing room reminiscent of archival newsprint and tactile paper.',
    lightText: false,
    border: true,
  },
]

const TYPOGRAPHY_SYSTEM = [
  {
    family: 'Bimble',
    role: 'Main Font · Primary Display & Headlines',
    sample: 'HIKAYATUL KIFAAH',
    desc: 'The official primary display typeface of KIIFAH. Characterful, bold, and expressive — anchors all major headlines, mastheads, and chapter headers.',
    fontClass: 'font-display',
  },
  {
    family: 'Plus Jakarta Sans',
    role: 'Body Font · Interface & Documentary Text',
    sample: 'Documenting the four-month living journey of KIIFAH.',
    desc: 'High-legibility geometric sans-serif engineered for continuous reading across all committee records, profiles, and dispatches.',
    fontClass: 'font-sans',
  },
  {
    family: 'Tentang Nanti (TNanti)',
    role: 'Editorial Font · Quotes, Pulls & Special Reflections',
    sample: '“Every struggle has a story worth remembering.”',
    desc: 'Distinctive literary accent typeface specifically reserved for inspirational quotes, member reflections, and manifesto declarations.',
    fontClass: 'font-quote',
  },
  {
    family: 'VEXA',
    role: 'Arabic Typography · Identity & Calligraphic Headers',
    sample: 'حِكَايَةُ كِفَاحٍ · اللَّجْنَةُ الرَّسْمِيَّةُ',
    desc: 'Graceful contemporary Arabic typography honouring the linguistic roots and spiritual covenant of the committee name.',
    fontClass: 'font-arabic',
    rtl: true,
  },
]

export default function IdentityPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const [specimenText, setSpecimenText] = useState('Every struggle has a story worth remembering.')

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {})
    setCopiedHex(hex)
    setTimeout(() => setCopiedHex(null), 1800)
  }
  return (
    <AppShell>
      <EditorialHero
        title="Identity & Philosophy"
        arabicTitle="الهوية وفلسفة الشعار"
        badge="KIIFAH · Visual & Philosophical Architecture"
        subtitle="The history, naming philosophy, symbolism, color hierarchy, and manifesto that anchor the KIIFAH committee."
        archiveIndex="02 — IDENTITY"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-24">
        {/* ─── CHAPTER LINKS BAR ──────────────────────────────────────────────── */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { slug: 'history', title: 'History & Meaning', num: '01', desc: 'The linguistic root of KIIFAH and our founding purpose' },
            { slug: 'logo', title: 'Logo Philosophy', num: '02', desc: 'The maple crest, Arabic calligraphy, and mark anatomy' },
            { slug: 'manifesto', title: 'The Manifesto', num: '03', desc: 'Our five commitments to truthful digital memory' },
          ].map(ch => (
            <Link
              key={ch.slug}
              to={`/identity/${ch.slug}`}
              className="group bg-white border border-[#DCE3E5] p-6 hover:border-[#006071] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] archive-index text-[#006071] font-bold block mb-2">{ch.num} / IDENTITY</span>
                <h3 className="font-display text-2xl text-[#111D20] group-hover:text-[#006071] transition-colors">{ch.title}</h3>
                <p className="text-xs text-[#526266] mt-2 leading-relaxed">{ch.desc}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-[#DCE3E5] flex justify-end items-center text-xs text-[#006071] font-medium">
                <span className="flex items-center gap-1">Read Chapter <ArrowUpRight size={13} /></span>
              </div>
            </Link>
          ))}
        </div>

        {/* ─── SECTION 1: NAME PHILOSOPHY ─────────────────────────────────────── */}
        <section className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="archive-index text-[#006071] font-bold">ETYMOLOGY & FOUNDATION</span>
            <h2 className="font-display text-4xl sm:text-5xl text-[#111D20] leading-[1.05]">
              The Meaning of <span className="text-[#006071]">KIIFAH</span>
            </h2>
            <div className="prose text-[#526266] space-y-4 text-sm leading-relaxed">
              <p>
                In the Arabic lexicon, <strong>Al-Kifah (الكفاح)</strong> denotes sincere striving, steadfast struggle, and purposeful perseverance in the face of demanding responsibilities.
              </p>
              <p>
                A committee is never merely an administrative entity; it is a fellowship bound by time, pressure, and collective will. The four months of KIIFAH represent hundreds of hours of coordinated exertion — quiet sacrifices made away from the spotlight.
              </p>
              <blockquote className="italic font-quote text-2xl text-[#111D20] border-l-3 border-[#10DFE6] pl-5 py-2 bg-[#F8F8F8]">
                “Every struggle has a story worth remembering. We do not document to boast of triumphs, but to honour the striving itself.”
              </blockquote>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#006071] text-white p-8 md:p-12 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 pointer-events-none opacity-20">
              <MapleLeafMotif variant="falling" size="xl" opacity={0.4} />
            </div>
            <div className="space-y-4 relative z-10 text-right">
              <p className="font-arabic text-4xl sm:text-5xl text-[#10DFE6]">كِفَاحٌ</p>
              <p className="text-xs archive-index text-white/50 tracking-widest">ROOT: ك - ف - ح</p>
              <p className="font-display text-2xl text-white font-normal leading-snug">
                الجِهَادُ وَالسَّعْيُ فِي سَبِيلِ الهَدَفِ الأَسْمَى
              </p>
              <p className="text-xs text-white/70 max-w-md ml-auto leading-relaxed">
                Striving and perseverance towards the higher objective — building lasting brotherhood and legacy through unselfish service.
              </p>
            </div>
          </div>
        </section>

        {/* ─── SECTION 2: LOGO ANATOMY ────────────────────────────────────────── */}
        <section className="space-y-8">
          <div className="border-b border-[#DCE3E5] pb-3">
            <span className="archive-index text-[#006071] font-bold">VISUAL ARCHITECTURE</span>
            <h2 className="font-display text-3xl md:text-4xl text-[#111D20] mt-1">
              Logo Anatomy & Emblematic Structure
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Mark 1: Main Logo */}
            <div className="bg-white border border-[#DCE3E5] p-6 space-y-4 text-center hover:border-[#006071] transition-colors">
              <div className="h-40 flex items-center justify-center bg-[#F8F8F8] p-4 border border-[#DCE3E5]">
                <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-24 w-auto object-contain drop-shadow-sm" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] archive-index text-[#006071] font-bold block">01 / MAIN LOGO</span>
                <h3 className="font-display text-xl text-[#111D20]">Main Logo (Lambang Utama)</h3>
                <p className="text-xs text-[#526266] leading-relaxed">
                  The primary emblem of KIIFAH. Stylized letter &lsquo;K&rsquo; and autumn maple leaf silhouette in official deep turquoise.
                </p>
              </div>
            </div>

            {/* Mark 2: Support Logo */}
            <div className="bg-white border border-[#DCE3E5] p-6 space-y-4 text-center hover:border-[#006071] transition-colors">
              <div className="h-40 flex items-center justify-center bg-[#006071] p-4 border border-[#004652]">
                <img src="/branding/khot-lajnah1.png" alt="Khot Lajnah Support Logo" className="h-16 w-auto object-contain invert drop-shadow-sm" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] archive-index text-[#10DFE6] font-bold block">02 / SUPPORT LOGO</span>
                <h3 className="font-display text-xl text-[#111D20]">Support Logo (Khot Lajnah)</h3>
                <p className="text-xs text-[#526266] leading-relaxed">
                  Official Arabic calligraphy support mark specifically drafted for Lajnah KIIFAH, expressing Islamic character and heritage.
                </p>
              </div>
            </div>

            {/* Mark 3: Text Effect */}
            <div className="bg-white border border-[#DCE3E5] p-6 space-y-4 text-center hover:border-[#006071] transition-colors">
              <div className="h-40 flex items-center justify-center bg-[#F8F8F8] p-4 border border-[#DCE3E5]">
                <img src="/branding/kifaah-text.png" alt="Kifaah Text Effect" className="h-12 w-auto object-contain drop-shadow-sm" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] archive-index text-[#F78C28] font-bold block">03 / TEXT EFFECT</span>
                <h3 className="font-display text-xl text-[#111D20]">Text Effect (Tipografi Kifaah)</h3>
                <p className="text-xs text-[#526266] leading-relaxed">
                  Distinct 3D text effect balancing modern bold energy with memorable visual punch for celebrations and posters.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 3: MAPLE LEAF SYMBOLISM ─────────────────────────────────── */}
        <section className="bg-white border border-[#DCE3E5] p-8 md:p-14 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-6 border-b lg:border-b-0 lg:border-r border-[#DCE3E5]">
            <MapleLeafMotif variant="single" size="xl" opacity={0.9} floating />
            <h3 className="font-display text-3xl text-[#111D20] mt-6">The Maple Leaf Motif</h3>
            <p className="text-xs archive-index text-[#D9681E] mt-1 font-semibold">THE BADGE OF RENEWAL</p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h4 className="font-display text-2xl text-[#006071]">Why the Maple Leaf?</h4>
            <div className="space-y-4 text-sm text-[#526266] leading-relaxed">
              <p>
                Unlike evergreen foliage that remains static, the maple leaf undergoes a profound transformation. As its season closes, it blazes in radiant amber, burnt orange, and gold before gently descending to enrich the earth.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 pt-2">
                <div className="border-l-2 border-[#006071] pl-3 space-y-1">
                  <p className="font-bold text-[#111D20] text-xs">01 · Resilience</p>
                  <p className="text-[11px]">Withstands harsh elements and seasonal pressure without breaking.</p>
                </div>
                <div className="border-l-2 border-[#10DFE6] pl-3 space-y-1">
                  <p className="font-bold text-[#111D20] text-xs">02 · Transformation</p>
                  <p className="text-[11px]">Beauty attained through maturation, effort, and lived experience.</p>
                </div>
                <div className="border-l-2 border-[#F78C28] pl-3 space-y-1">
                  <p className="font-bold text-[#111D20] text-xs">03 · Legacy</p>
                  <p className="text-[11px]">Fallen leaves become the fertile ground for next year&apos;s seeds.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 4: COLOR SYSTEM ────────────────────────────────────────── */}
        <section className="space-y-8">
          <div className="border-b border-[#DCE3E5] pb-3">
            <span className="archive-index text-[#006071] font-bold">CHROMATIC FOUNDATION</span>
            <h2 className="font-display text-3xl md:text-4xl text-[#111D20] mt-1">
              Official KIIFAH Color Palette
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COLOR_SWATCHES.map(c => (
              <button
                key={c.hex}
                type="button"
                onClick={() => copyHex(c.hex)}
                className="text-left bg-white border border-[#DCE3E5] hover:border-[#006071] transition-colors overflow-hidden flex flex-col justify-between group"
              >
                <div
                  className="h-28 w-full flex flex-col justify-between p-4"
                  style={{ backgroundColor: c.hex }}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] archive-index font-bold ${c.lightText ? 'text-white/80' : 'text-[#111D20]/75'}`}>
                      HEX {c.hex}
                    </span>
                    {copiedHex === c.hex ? (
                      <Check size={14} className={c.lightText ? 'text-[#10DFE6]' : 'text-[#006071]'} />
                    ) : (
                      <Copy size={12} className={`opacity-0 group-hover:opacity-80 transition-opacity ${c.lightText ? 'text-white' : 'text-[#111D20]'}`} />
                    )}
                  </div>
                  <span className={`font-mono text-xs font-semibold ${c.lightText ? 'text-white' : 'text-[#111D20]'}`}>
                    {copiedHex === c.hex ? 'Copied!' : c.hex}
                  </span>
                </div>
                <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg text-[#111D20] leading-tight">{c.name}</h3>
                    <p className="text-[10px] archive-index text-[#006071] font-semibold">{c.role}</p>
                    <p className="text-xs text-[#526266] mt-2 leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ─── SECTION 5: TYPOGRAPHY HIERARCHY ─────────────────────────────────── */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE3E5] pb-4">
            <div>
              <span className="archive-index text-[#006071] font-bold">INTERACTIVE TYPE SPECIMEN</span>
              <h2 className="font-display text-3xl md:text-4xl text-[#111D20] mt-1">
                Typographic System
              </h2>
            </div>
            <input
              type="text"
              value={specimenText}
              onChange={e => setSpecimenText(e.target.value)}
              aria-label="Test custom specimen text"
              placeholder="Type to test fonts…"
              className="border border-[#DCE3E5] bg-white px-3 py-1.5 text-xs w-full sm:w-64 focus:outline-none focus:border-[#006071]"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {TYPOGRAPHY_SYSTEM.map(t => (
              <div key={t.family} className="bg-white border border-[#DCE3E5] p-6 space-y-4">
                <div className="flex justify-between items-baseline border-b border-[#DCE3E5] pb-2">
                  <h3 className="font-display text-2xl text-[#111D20]">{t.family}</h3>
                  <span className="text-[10px] archive-index text-[#006071] font-semibold">{t.role}</span>
                </div>
                <div className={`p-4 bg-[#F8F8F8] border border-[#DCE3E5] text-2xl text-[#111D20] leading-tight ${t.fontClass} ${t.rtl ? 'text-right' : ''}`}>
                  {t.rtl ? t.sample : (specimenText || t.sample)}
                </div>
                <p className="text-xs text-[#526266] leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
