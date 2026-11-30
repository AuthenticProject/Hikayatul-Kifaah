import { motion } from 'framer-motion'
import type { TimelineEvent } from '../../types/database'
import { archiveDate, formatDate } from '../../lib/utils'
import { ArrowUpRight, Calendar } from 'lucide-react'

interface Props {
  event: TimelineEvent
  isLast?: boolean
  index?: number
  onInspect?: (event: TimelineEvent) => void
}

export function TimelineItem({ event, isLast, index = 0, onInspect }: Props) {
  const coverUrl =
    event.activity?.cover_media?.signed_url ||
    event.journal_entry?.cover_media?.signed_url

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.05, duration: 0.45 }}
      className="relative flex gap-6"
    >
      {/* Spine */}
      <div className="flex flex-col items-center">
        <div
          className={`w-3.5 h-3.5 rounded-full border-2 mt-2 shrink-0 ${
            event.status === 'published'
              ? 'border-[#006071] bg-[#10DFE6]'
              : 'border-[#526266]/40 bg-[#F8F8F8]'
          }`}
        />
        {!isLast && <div className="w-px flex-1 bg-[#DCE3E5] mt-1.5" />}
      </div>

      {/* Milestone Card */}
      <div className="pb-10 flex-1">
        <div
          onClick={() => onInspect?.(event)}
          role={onInspect ? 'button' : undefined}
          tabIndex={onInspect ? 0 : undefined}
          onKeyDown={e => {
            if (onInspect && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault()
              onInspect(event)
            }
          }}
          className={`bg-white border border-[#DCE3E5] p-5 md:p-6 transition-all ${
            onInspect ? 'cursor-pointer hover:border-[#006071] hover:shadow-sm group' : ''
          }`}
        >
          <div className="grid md:grid-cols-12 gap-5 items-center">
            <div className={coverUrl ? 'md:col-span-8 space-y-2' : 'md:col-span-12 space-y-2'}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[10px] text-[#006071] font-semibold tracking-widest archive-index">
                  {event.phase_label}
                </span>
                <span className="text-[10px] text-[#526266] flex items-center gap-1 archive-index">
                  <Calendar size={11} />
                  {archiveDate(event.event_date)} · {formatDate(event.event_date)}
                </span>
              </div>

              <h3 className="font-display text-2xl text-[#111D20] group-hover:text-[#006071] transition-colors">
                {event.title}
              </h3>

              <p className="text-[#526266] text-sm leading-relaxed">{event.description}</p>

              {onInspect && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#006071] pt-1">
                  Inspect Milestone <ArrowUpRight size={13} />
                </span>
              )}
            </div>

            {coverUrl && (
              <div className="md:col-span-4 aspect-[4/3] overflow-hidden border border-[#DCE3E5] bg-[#042A33]">
                <img
                  src={coverUrl}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
