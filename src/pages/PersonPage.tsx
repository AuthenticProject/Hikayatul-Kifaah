import { useParams, Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { DEMO_MEMBERS } from '../lib/demoData'
import NotFoundPage from './NotFoundPage'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

export default function PersonPage() {
  const { id } = useParams<{ id: string }>()
  const member = DEMO_MEMBERS.find(m => m.id === id)
  if (!member) return <NotFoundPage />

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-16 space-y-12">
        <Link
          to="/people"
          className="text-xs archive-index text-[#006071] hover:text-[#004652] inline-flex items-center gap-1.5 font-bold"
        >
          <ArrowLeft size={13} /> Back to Committee Directory
        </Link>

        {/* Editorial Dossier Card */}
        <article className="bg-white border border-[#DCE3E5] overflow-hidden">
          {/* Dossier Header Strip */}
          <div className="bg-[#111D20] text-white px-6 md:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-[#10DFE6] archive-index font-bold">CADRE DOSSIER REF:</span>
              <span className="font-mono text-white/80">{member.id.toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-3 text-white/60">
              <span className="flex items-center gap-1 text-[#10DFE6]">
                <ShieldCheck size={14} /> Active Committee Cadre
              </span>
              <span>·</span>
              <span>Term: 2026 – 2027</span>
            </div>
          </div>

          {/* Dossier Body */}
          <div className="p-8 md:p-12 grid lg:grid-cols-12 gap-10">
            {/* Left Portrait & Quick Facts */}
            <div className="lg:col-span-4 space-y-6">
              <div className="film-frame aspect-square max-w-64 mx-auto lg:mx-0">
                <div className="w-full h-full bg-[#006071] text-white flex flex-col items-center justify-center">
                  <span className="font-display text-7xl font-light">{member.full_name.replace('[DEMO] ', '')[0]}</span>
                  <span className="text-[10px] archive-index text-[#10DFE6] mt-2">OFFICIAL PORTRAIT</span>
                </div>
              </div>

              <div className="border border-[#DCE3E5] p-4 bg-[#F8F8F8] space-y-3 text-xs">
                <div>
                  <span className="text-[10px] archive-index text-[#526266] block">OFFICIAL STATUS</span>
                  <span className="font-semibold text-emerald-700">Active Duty</span>
                </div>
                <div>
                  <span className="text-[10px] archive-index text-[#526266] block">DIVISIONS</span>
                  <div className="space-y-1 mt-1">
                    {member.divisions?.map(d => (
                      <p key={d.id} className="font-medium text-[#111D20]">
                        {d.name.replace('[DEMO] ', '')}
                      </p>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] archive-index text-[#526266] block">COMMITTEE ROLE</span>
                  <span className="font-medium text-[#111D20]">{member.role_title}</span>
                </div>
              </div>
            </div>

            {/* Right Biography & Quotation */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <span className="text-[10px] archive-index text-[#006071] font-bold block mb-1">
                  {member.role_title.toUpperCase()}
                </span>
                <h1 className="font-display text-4xl sm:text-5xl text-[#111D20] leading-tight">
                  {member.full_name}
                </h1>
                {member.arabic_name && (
                  <p className="font-arabic text-2xl text-[#006071] mt-1">{member.arabic_name}</p>
                )}
              </div>

              {member.quote && (
                <blockquote className="border-l-2 border-[#F78C28] pl-5 py-2.5 font-quote italic text-2xl text-[#111D20] bg-[#F8F8F8]/60">
                  “{member.quote}”
                </blockquote>
              )}

              <div className="space-y-4 text-sm text-[#526266] leading-relaxed pt-2">
                <h2 className="font-display text-2xl text-[#111D20]">Committee Responsibilities & Striving</h2>
                <p>
                  As {member.role_title}, {member.full_name} is charged with steering division objectives, ensuring seamless coordination between operational squads, and preserving the core principles of KIIFAH throughout this four-month mandate.
                </p>
                {member.bio && (
                  <p className="leading-relaxed">
                    {member.bio}
                  </p>
                )}
              </div>

              <div className="pt-8 border-t border-[#DCE3E5] flex flex-wrap items-center justify-between gap-4 text-xs text-[#526266]">
                <span className="archive-index">RECORD AUTHENTICATED BY SUPER ADMIN</span>
                <span className="font-mono text-[10px]">VER: 1.0.0 · HIKAYATUL KIFAAH</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </AppShell>
  )
}
