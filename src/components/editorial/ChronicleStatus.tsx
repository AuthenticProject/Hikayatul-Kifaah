// src/components/editorial/ChronicleStatus.tsx
// Small badge / pill that shows whether a section is Available, Ongoing, or Coming Later.
// Used in navigation and section headers.

import { cn } from '../../lib/utils'
import type { SectionAvailability } from '../../lib/chronicle'
import { activePulse } from '../../lib/chronicle'

interface Props {
  availability: SectionAvailability
  className?: string
  compact?: boolean
}

const STYLES: Record<SectionAvailability, string> = {
  available:    'text-emerald-600 border-emerald-200 bg-emerald-50',
  ongoing:      'text-[#006071] border-[#10DFE6]/40 bg-[#10DFE6]/8',
  coming_later: 'text-[#526266] border-[#DCE3E5] bg-[#F8F8F8]',
  hidden:       'text-[#526266]/40 border-transparent',
}

const LABELS: Record<SectionAvailability, string> = {
  available:    'Available',
  ongoing:      'Ongoing',
  coming_later: 'Coming Later',
  hidden:       'Hidden',
}

export function ChronicleStatus({ availability, className, compact }: Props) {
  const pulse = activePulse(availability)

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border rounded-full text-[9px] tracking-widest uppercase font-medium',
        compact ? 'px-2 py-0.5' : 'px-2.5 py-1',
        STYLES[availability],
        className,
      )}
    >
      {pulse ? (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10DFE6] opacity-50" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10DFE6]" />
        </span>
      ) : (
        <span className={cn(
          'h-1.5 w-1.5 rounded-full',
          availability === 'available' ? 'bg-emerald-500' : 'bg-[#DCE3E5]',
        )} />
      )}
      {LABELS[availability]}
    </span>
  )
}
