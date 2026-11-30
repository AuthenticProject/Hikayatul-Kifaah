import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { ContentMedia } from '../../types/database'

interface Props {
  items: ContentMedia[]
  startIndex: number
  onClose: () => void
}

export function MediaLightbox({ items, startIndex, onClose }: Props) {
  const [index, setIndex] = useState(startIndex)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') setIndex(i => Math.max(0, i - 1))
      if (e.key === 'ArrowRight') setIndex(i => Math.min(items.length - 1, i + 1))
    }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [items.length, onClose])

  const item = items[index]

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      role="dialog"
      aria-modal
      aria-label="Media lightbox"
    >
      <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors">
        <X size={24} />
      </button>
      {index > 0 && (
        <button onClick={() => setIndex(i => i - 1)} aria-label="Previous" className="absolute left-4 text-white/60 hover:text-white transition-colors">
          <ChevronLeft size={32} />
        </button>
      )}
      {index < items.length - 1 && (
        <button onClick={() => setIndex(i => i + 1)} aria-label="Next" className="absolute right-4 text-white/60 hover:text-white transition-colors">
          <ChevronRight size={32} />
        </button>
      )}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="max-w-5xl max-h-[90vh] w-full px-16 flex items-center justify-center"
        >
          {item.media?.signed_url && item.media.media_type !== 'video' ? (
            <img
              src={item.media.signed_url}
              alt={item.media.alt_text || ''}
              className="max-h-[85vh] max-w-full object-contain"
            />
          ) : item.media?.signed_url ? (
            <video
              src={item.media.signed_url}
              controls
              autoPlay
              className="max-h-[85vh] max-w-full"
            />
          ) : (
            <div className="text-white/40">Media unavailable</div>
          )}
        </motion.div>
      </AnimatePresence>
      {item.caption && (
        <p className="absolute bottom-4 left-0 right-0 text-center text-white/60 text-sm px-8">{item.caption}</p>
      )}
      <p className="absolute bottom-4 right-4 text-white/30 text-xs">{index + 1} / {items.length}</p>
    </div>
  )
}
