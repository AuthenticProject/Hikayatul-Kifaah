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
  accentColor?: string  // override for specific pages
}

/**
 * EditorialHero — per-page editorial header.
 * No coverUrl: deep teal editorial full-bleed panel with grain, texture, and large Bimble type.
 * With coverUrl: overlay image with gradient scrim.
 */
export function EditorialHero({
  title,
  subtitle,
  arabicTitle,
  date,
  archiveIndex,
  coverUrl,
  badge,
  children,
  accentColor = '#10DFE6',
}: Props) {
  return (
    <section className="relative overflow-hidden" aria-label={`${title} hero`}>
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
              <span className="inline-block text-[10px] tracking-widest uppercase mb-3" style={{ color: accentColor }}>
                {badge}
              </span>
            )}
            {archiveIndex && (
              <span className="block text-[10px] text-white/40 tracking-widest mb-1 archive-index">{archiveIndex}</span>
            )}
            {arabicTitle && (
              <p className="font-arabic text-xl mb-1 text-right" style={{ color: `${accentColor}cc` }}>{arabicTitle}</p>
            )}
            <h1 className="font-display text-3xl md:text-5xl text-white leading-tight">{title}</h1>
            {subtitle && <p className="text-white/70 mt-2 text-base max-w-2xl">{subtitle}</p>}
            {date && <p className="text-white/40 text-xs mt-3 tracking-wide">{date}</p>}
          </div>
        </div>
      ) : (
        <div className="bg-[#042A33] text-white relative overflow-hidden">
          {/* Texture layer */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay pointer-events-none"
            style={{ backgroundImage: `url('/branding/backgrounds/bg1.png')` }}
            aria-hidden="true"
          />
          {/* Grain */}
          <div className="grain-overlay" aria-hidden="true" />

          {/* Large chapter number watermark — left */}
          {archiveIndex && (
            <div
              className="absolute -left-4 top-0 bottom-0 flex items-center pointer-events-none select-none"
              aria-hidden="true"
            >
              <span
                className="font-display text-[20vw] leading-none text-white/[0.03]"
              >
                {archiveIndex.split('—')[0].trim()}
              </span>
            </div>
          )}

          <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 relative z-10">
            <div className="max-w-4xl">
              {badge && (
                <motion.span
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="block text-[10px] tracking-widest uppercase mb-4 archive-index"
                  style={{ color: accentColor }}
                >
                  {badge}
                </motion.span>
              )}
              {archiveIndex && (
                <span className="block text-white/25 text-[10px] tracking-widest mb-2 archive-index">
                  {archiveIndex}
                </span>
              )}
              {arabicTitle && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="font-arabic text-2xl mb-3"
                  style={{ color: `${accentColor}99` }}
                >
                  {arabicTitle}
                </motion.p>
              )}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-tight"
              >
                {title}
              </motion.h1>
              {subtitle && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-white/65 mt-5 text-lg max-w-2xl leading-relaxed"
                >
                  {subtitle}
                </motion.p>
              )}
              {date && <p className="text-white/35 text-xs mt-6 archive-index">{date}</p>}
            </div>
          </div>

          {/* Bottom editorial rule */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      )}
      {children && <div className="bg-[#F8F8F8]">{children}</div>}
    </section>
  )
}
