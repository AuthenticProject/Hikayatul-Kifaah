import { motion } from 'framer-motion'

interface Props {
  title: string
  subtitle?: string
  arabicTitle?: string
  date?: string
  archiveIndex?: string
  coverUrl?: string | null
  badge?: string
  children?: React.ReactNode
}

export function EditorialHero({ title, subtitle, arabicTitle, date, archiveIndex, coverUrl, badge, children }: Props) {
  return (
    <section className="relative overflow-hidden">
      {coverUrl ? (
        <div className="relative h-[55vh] min-h-80 max-h-[560px]">
          <img
            src={coverUrl}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111D20]/80 via-[#111D20]/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-5xl">
            {badge && (
              <span className="inline-block text-[10px] text-[#10DFE6] tracking-widest uppercase mb-3">{badge}</span>
            )}
            {archiveIndex && (
              <span className="block text-[10px] text-white/40 tracking-widest mb-1 archive-index">{archiveIndex}</span>
            )}
            {arabicTitle && (
              <p className="font-arabic text-[#10DFE6]/80 text-xl mb-1 text-right">{arabicTitle}</p>
            )}
            <h1 className="font-display text-3xl md:text-5xl text-white leading-tight">{title}</h1>
            {subtitle && <p className="text-white/70 mt-2 text-base max-w-2xl">{subtitle}</p>}
            {date && <p className="text-white/40 text-xs mt-3 tracking-wide">{date}</p>}
          </div>
        </div>
      ) : (
        <div className="bg-[#006071] text-white px-6 md:px-12 py-16 md:py-24 max-w-5xl mx-auto">
          {badge && (
            <motion.span
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className="block text-[#10DFE6] text-[10px] tracking-widest uppercase mb-4"
            >
              {badge}
            </motion.span>
          )}
          {archiveIndex && (
            <span className="block text-white/30 text-[10px] tracking-widest mb-2 archive-index">{archiveIndex}</span>
          )}
          {arabicTitle && (
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
              className="font-arabic text-[#10DFE6]/70 text-2xl mb-2 text-right"
            >
              {arabicTitle}
            </motion.p>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-6xl leading-tight"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="text-white/70 mt-4 text-lg max-w-2xl"
            >
              {subtitle}
            </motion.p>
          )}
          {date && <p className="text-white/40 text-xs mt-6 tracking-wide">{date}</p>}
        </div>
      )}
      {children && <div className="bg-[#F8F8F8]">{children}</div>}
    </section>
  )
}
