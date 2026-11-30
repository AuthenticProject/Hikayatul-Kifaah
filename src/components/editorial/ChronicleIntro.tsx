import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'


const STORAGE_KEY = 'hk_intro_seen'

export function ChronicleIntro() {
  const prefersReduced = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !sessionStorage.getItem(STORAGE_KEY)
  })

  useEffect(() => {
    if (!visible) return
    if (prefersReduced) {
      sessionStorage.setItem(STORAGE_KEY, '1')
      setVisible(false)
      return
    }
    const timer = setTimeout(() => {
      sessionStorage.setItem(STORAGE_KEY, '1')
      setVisible(false)
    }, 1350)
    return () => clearTimeout(timer)
  }, [visible, prefersReduced])

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
          role="dialog"
          aria-label="Chronicle opening"
          className="fixed inset-0 z-50 bg-[#042A33] text-white flex flex-col items-center justify-center p-6 cursor-pointer select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center text-center space-y-4"
          >
            <div className="flex items-center gap-4">
              <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-14 w-auto object-contain drop-shadow-md" />
              <img src="/branding/khot-lajnah1.png" alt="KIIFAH Support Logo" className="h-9 w-auto invert opacity-90" />
            </div>
            <img src="/branding/kifaah-text.png" alt="KIIFAH" className="h-10 w-auto object-contain opacity-95" />
            <p className="font-arabic text-2xl md:text-3xl text-[#10DFE6]">حِكَايَةُ كِفَاحٍ</p>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight">Hikayatul Kifaah</h2>
            <p className="archive-index text-white/50">EDITION 01 · LIVING CHRONICLE</p>
          </motion.div>

          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-8 archive-index text-white/40 hover:text-white transition-colors"
          >
            Click anywhere to enter →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
