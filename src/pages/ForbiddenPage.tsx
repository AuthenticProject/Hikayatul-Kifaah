import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { Home, ShieldOff } from 'lucide-react'

export default function ForbiddenPage() {
  const codeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = codeRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.opacity = '1'
      return
    }
    el.style.opacity = '0'
    el.style.transform = 'translateY(24px)'
    el.style.transition = 'opacity 0.9s ease, transform 0.9s ease'
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      })
    })
  }, [])

  return (
    <AppShell>
      <div className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden bg-[#042A33] px-6 py-20">
        {/* Grain overlay */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Background maple leaves */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-8 right-8 opacity-[0.06] text-[#D9681E]">
            <MapleLeafMotif size="xl" className="w-64 h-64" />
          </div>
          <div className="absolute bottom-10 left-10 opacity-[0.06] text-[#F78C28]">
            <MapleLeafMotif size="xl" className="w-44 h-44" />
          </div>
        </div>

        {/* Archive index stamp */}
        <div className="mb-4 relative z-10">
          <span className="archive-index text-[#D9681E]/60 tracking-[0.3em] text-xs">
            CHRONICLE · ACCESS DENIED
          </span>
        </div>

        {/* Large 403 */}
        <div ref={codeRef} className="relative z-10 text-center">
          <div className="relative inline-block">
            <span
              className="font-display text-[clamp(100px,25vw,220px)] leading-none text-transparent select-none"
              style={{
                WebkitTextStroke: '1px rgba(217,104,30,0.25)',
              }}
              aria-hidden="true"
            >
              403
            </span>
            <span
              className="absolute inset-0 font-display text-[clamp(100px,25vw,220px)] leading-none text-[#D9681E]/20 select-none blur-[2px]"
              aria-hidden="true"
            >
              403
            </span>
          </div>

          {/* Arabic phrase */}
          <p className="font-arabic text-[#D9681E] text-2xl -mt-4 mb-6" lang="ar">
            ممنوع · غير مصرح
          </p>

          {/* Editorial divider */}
          <div className="w-16 h-px bg-[#D9681E]/40 mx-auto mb-6" />

          <h1 className="font-display text-white text-3xl md:text-4xl mb-3">
            Access Restricted
          </h1>
          <p className="text-[#DCE3E5]/60 text-sm max-w-sm mx-auto leading-relaxed mb-10">
            This chapter of the chronicle is sealed. You do not have the clearance to enter this
            space. If you believe this is a mistake, contact your Super Admin.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#D9681E] text-white text-sm font-medium hover:bg-[#F78C28] hover:text-[#042A33] transition-colors duration-300"
            >
              <Home size={15} />
              Return to Chronicle
            </Link>
            <div className="inline-flex items-center gap-2 px-6 py-2.5 border border-white/20 text-white/50 text-sm cursor-not-allowed select-none">
              <ShieldOff size={15} />
              Clearance Required
            </div>
          </div>
        </div>

        {/* Footer archive stamp */}
        <div className="absolute bottom-8 left-0 right-0 text-center z-10">
          <span className="font-mono text-[10px] text-white/20 tracking-widest">
            HIKAYATUL KIFAAH · حِكَايَةُ كِفَاحٍ
          </span>
        </div>
      </div>
    </AppShell>
  )
}
