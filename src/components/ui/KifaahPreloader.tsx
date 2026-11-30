import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  onComplete: () => void
}

/**
 * KifaahPreloader — branded preloader shown once per session.
 * <1.5s, can be skipped. Shows main logo, Arabic identity, Bimble title, progress bar.
 */
export function KifaahPreloader({ onComplete }: Props) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'counting' | 'done'>('counting')
  const startRef = useRef<number>(0)
  const DURATION = 1200 // ms

  useEffect(() => {
    startRef.current = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startRef.current
      const p = Math.min(100, (elapsed / DURATION) * 100)
      setProgress(p)
      if (p < 100) {
        requestAnimationFrame(tick)
      } else {
        setPhase('done')
        setTimeout(onComplete, 400)
      }
    }

    requestAnimationFrame(tick)
  }, [onComplete])

  const skip = () => {
    setProgress(100)
    setPhase('done')
    setTimeout(onComplete, 200)
  }

  return (
    <AnimatePresence>
      {phase !== 'done' || progress < 100 ? (
        <motion.div
          key="preloader"
          className="kifaah-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
        >
          {/* Background texture */}
          <div
            className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{ backgroundImage: "url('/branding/backgrounds/bg1.png')" }}
            aria-hidden="true"
          />
          <div className="grain-overlay" aria-hidden="true" />

          {/* Content */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-6 px-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {/* Main logo */}
            <img
              src="/branding/kifah-fix-bwangett.png"
              alt="KIIFAH"
              className="h-20 w-auto brightness-150 drop-shadow-lg"
            />

            {/* Arabic identity */}
            <p className="font-arabic text-3xl text-[#10DFE6] leading-relaxed">
              حِكَايَةُ كِفَاحٍ
            </p>

            {/* Title */}
            <h1 className="font-display text-white text-4xl sm:text-5xl tracking-tight leading-none">
              Hikayatul<br />
              <span className="italic text-[#10DFE6]">Kifaah</span>
            </h1>

            {/* Tagline */}
            <p className="font-quote text-white/60 text-lg italic">
              "Every struggle has a story worth remembering."
            </p>

            {/* Progress counter */}
            <p className="font-mono text-xs text-white/35 tracking-widest uppercase">
              Loading — {Math.round(progress)}%
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="preloader-progress" style={{ width: `${progress}%` }} />

          {/* Skip button */}
          <button
            onClick={skip}
            className="absolute bottom-6 right-6 text-xs text-white/35 hover:text-white/70 transition-colors font-mono uppercase tracking-widest"
          >
            Skip →
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
