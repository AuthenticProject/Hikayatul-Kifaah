import type { GuestbookEntry } from '../../types/database'
import { formatDate } from '../../lib/utils'
import { MapleLeafMotif } from './MapleLeafMotif'

interface Props {
  entry: GuestbookEntry
  index?: number
}

export function GuestbookCard({ entry, index = 1 }: Props) {
  return (
    <article className="bg-white border border-[#DCE3E5] p-6 md:p-8 space-y-4 relative overflow-hidden group hover:border-[#006071] transition-colors">
      {/* Archival header line */}
      <div className="flex items-center justify-between border-b border-[#DCE3E5] pb-3 text-[10px] archive-index text-[#526266]">
        <div className="flex items-center gap-2">
          <MapleLeafMotif variant="single" size="xs" opacity={0.6} />
          <span>COMMITTEE TELEGRAM #{String(index).padStart(3, '0')}</span>
        </div>
        <span>ARCHIVED {formatDate(entry.created_at)}</span>
      </div>

      {/* Message Text in Literary Typography */}
      <blockquote className="font-quote text-xl md:text-2xl text-[#111D20] leading-snug italic pt-1">
        “{entry.message}”
      </blockquote>

      {/* Author & Verification Seal */}
      <div className="pt-3 border-t border-[#DCE3E5]/70 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-xs bg-[#006071] text-white flex items-center justify-center font-bold text-[10px]">
            {entry.author?.full_name?.[0] ?? 'C'}
          </span>
          <div>
            <span className="font-semibold text-[#111D20] block leading-none">{entry.author?.full_name ?? 'Committee Member'}</span>
            <span className="text-[10px] text-[#526266] uppercase tracking-wider">{entry.author?.role_code?.replace('_', ' ') ?? 'Member'}</span>
          </div>
        </div>

        <span className="text-[10px] archive-index text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200">
          APPROVED RECORD
        </span>
      </div>
    </article>
  )
}
