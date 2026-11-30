import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { JournalEntry } from '../../types/database'
import { archiveDate, categoryLabel, truncate } from '../../lib/utils'
import { Badge } from '../ui/Badge'

interface Props { entry: JournalEntry; index?: number }

export function JournalCard({ entry, index = 0 }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="group"
    >
      <Link to={`/journal/${entry.slug}`} className="block">
        <div className="aspect-[4/3] bg-[#DCE3E5] overflow-hidden rounded-sm mb-3">
          {entry.cover_media?.signed_url ? (
            <img
              src={entry.cover_media.signed_url}
              alt={entry.cover_media.alt_text || entry.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#006071]/20 to-[#10DFE6]/10 flex items-end p-4">
              <span className="font-display text-[#006071]/40 text-3xl">{entry.title[0]}</span>
            </div>
          )}
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[9px] text-[#526266] tracking-widest archive-index">{archiveDate(entry.entry_date)}</span>
            <Badge variant="teal">{categoryLabel(entry.category)}</Badge>
          </div>
          <h3 className="font-display text-lg text-[#111D20] leading-snug group-hover:text-[#006071] transition-colors">
            {entry.title}
          </h3>
          <p className="text-[#526266] text-sm leading-relaxed">{truncate(entry.excerpt, 100)}</p>
        </div>
      </Link>
    </motion.article>
  )
}
