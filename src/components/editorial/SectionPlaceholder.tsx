// src/components/editorial/SectionPlaceholder.tsx
// Beautiful editorial empty-state for sections that are ongoing or coming later.
// Never shows a broken or obviously "empty" page.

import { motion } from 'framer-motion'
import type { SectionAvailability } from '../../lib/chronicle'
import { AVAILABILITY_COPY, activePulse } from '../../lib/chronicle'

interface Props {
  availability: SectionAvailability
  sectionName: string
  /** Optional custom override copy */
  customTitle?: string
  customSubtitle?: string
  /** Child slot — shown for 'ongoing' state below the pulse indicator */
  children?: React.ReactNode
}

export function SectionPlaceholder({
  availability,
  sectionName,
  customTitle,
  customSubtitle,
  children,
}: Props) {
  const copy = AVAILABILITY_COPY[availability]
  const pulse = activePulse(availability)

  if (availability === 'available' || availability === 'hidden') return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden"
    >
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGxpbmUgeDE9IjAiIHkxPSI2MCIgeDI9IjYwIiB5Mj0iMCIgc3Ryb2tlPSIjMDA2MDcxIiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvc3ZnPg==')]" aria-hidden />

      <div className="relative border border-[#DCE3E5] rounded-sm bg-[#F8F8F8] overflow-hidden">
        {/* Top accent line */}
        <div className={`h-px w-full ${pulse ? 'bg-[#10DFE6]' : 'bg-[#DCE3E5]'}`} />

        <div className="px-8 py-12 md:py-16 flex flex-col items-center text-center max-w-xl mx-auto">
          {/* Animated indicator */}
          <div className="relative mb-6">
            {pulse ? (
              <>
                <span className="relative flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10DFE6] opacity-30" />
                  <span className="relative inline-flex h-5 w-5 rounded-full border-2 border-[#10DFE6] bg-transparent" />
                </span>
              </>
            ) : (
              <span className="text-2xl text-[#DCE3E5]">{copy.icon}</span>
            )}
          </div>

          {/* Section label */}
          <p className="text-[9px] text-[#526266] tracking-widest uppercase mb-3 archive-index">
            {sectionName}
          </p>

          {/* Title */}
          <h3 className="font-display text-2xl md:text-3xl text-[#111D20] leading-tight mb-3">
            {customTitle ?? copy.title}
          </h3>

          {/* Subtitle */}
          <p className="text-[#526266] text-sm leading-relaxed max-w-sm">
            {customSubtitle ?? copy.subtitle}
          </p>

          {/* Arabic ornament */}
          <p className="font-arabic text-[#006071]/20 text-3xl mt-6" aria-hidden>
            {availability === 'ongoing' ? '◌' : '◦ ◦ ◦'}
          </p>
        </div>

        {/* Bottom accent */}
        {pulse && (
          <div className="px-8 pb-6 text-center">
            <div className="inline-flex items-center gap-2 text-[10px] text-[#10DFE6] tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10DFE6] animate-pulse" />
              Actively being updated
            </div>
          </div>
        )}

        {children && <div className="px-6 pb-8">{children}</div>}
      </div>
    </motion.div>
  )
}
