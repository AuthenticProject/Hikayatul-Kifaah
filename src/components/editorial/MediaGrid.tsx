import { useState } from 'react'
import type { ContentMedia } from '../../types/database'
import { MediaLightbox } from './MediaLightbox'
import { Play } from 'lucide-react'

interface Props { items: ContentMedia[] }

export function MediaGrid({ items }: Props) {
  const [lightbox, setLightbox] = useState<number | null>(null)

  if (!items.length) return null

  return (
    <>
      <div className={`grid gap-1 ${items.length === 1 ? 'grid-cols-1' : items.length === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3'}`}>
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setLightbox(i)}
            className="relative aspect-square bg-[#DCE3E5] overflow-hidden group focus-visible:ring-2 focus-visible:ring-[#006071]"
            aria-label={`Open media ${i + 1} of ${items.length}`}
          >
            {item.media?.signed_url ? (
              <>
                {item.media.media_type === 'video' ? (
                  <div className="w-full h-full bg-[#111D20] flex items-center justify-center">
                    <Play size={32} className="text-white/80" />
                  </div>
                ) : (
                  <img
                    src={item.media.signed_url}
                    alt={item.media.alt_text || item.caption || ''}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                )}
              </>
            ) : (
              <div className="w-full h-full bg-[#DCE3E5]" />
            )}
          </button>
        ))}
      </div>
      {lightbox !== null && (
        <MediaLightbox
          items={items}
          startIndex={lightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  )
}
