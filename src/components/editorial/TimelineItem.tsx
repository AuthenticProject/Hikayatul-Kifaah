import { motion } from 'framer-motion'
import type { TimelineEvent } from '../../types/database'
import { archiveDate } from '../../lib/utils'

interface Props { event: TimelineEvent; isLast?: boolean; index?: number }

export function TimelineItem({ event, isLast, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="relative flex gap-6"
    >
      {/* Spine */}
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full border-2 border-[#006071] bg-[#F8F8F8] mt-1 shrink-0" />
        {!isLast && <div className="w-px flex-1 bg-[#DCE3E5] mt-1" />}
      </div>
      {/* Content */}
      <div className="pb-8">
        <span className="text-[9px] text-[#526266] tracking-widest archive-index">{event.phase_label}</span>
        <p className="text-[9px] text-[#10DFE6] tracking-wide mt-0.5">{archiveDate(event.event_date)}</p>
        <h3 className="font-display text-xl text-[#111D20] mt-1">{event.title}</h3>
        <p className="text-[#526266] text-sm mt-1 leading-relaxed">{event.description}</p>
      </div>
    </motion.div>
  )
}
