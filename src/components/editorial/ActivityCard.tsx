import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Activity } from '../../types/database'
import { formatDate, archiveDate } from '../../lib/utils'
import { MapPin, Calendar } from 'lucide-react'

interface Props { activity: Activity; index?: number }

export function ActivityCard({ activity, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="group border border-[#DCE3E5] rounded-sm overflow-hidden hover:border-[#006071]/30 transition-colors"
    >
      <Link to={`/journey/${activity.slug}`} className="block">
        <div className="aspect-video bg-[#DCE3E5] overflow-hidden">
          {activity.cover_media?.signed_url ? (
            <img
              src={activity.cover_media.signed_url}
              alt={activity.cover_media.alt_text || activity.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#006071]/10 to-[#10DFE6]/10" />
          )}
        </div>
        <div className="p-4 space-y-2">
          <span className="text-[9px] text-[#526266] tracking-widest archive-index">{archiveDate(activity.activity_date)}</span>
          <h3 className="font-display text-xl text-[#111D20] leading-snug group-hover:text-[#006071] transition-colors">
            {activity.title}
          </h3>
          <p className="text-[#526266] text-sm">{activity.summary}</p>
          <div className="flex items-center gap-4 text-xs text-[#526266] pt-1">
            <span className="flex items-center gap-1"><Calendar size={11} />{formatDate(activity.activity_date)}</span>
            {activity.location && <span className="flex items-center gap-1"><MapPin size={11} />{activity.location}</span>}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
