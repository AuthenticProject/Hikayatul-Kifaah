import { useEffect, useRef, useState } from 'react'

interface ImageFrameProps {
  src?: string
  alt: string
  aspectRatio?: string   // e.g. '4/3', '16/9', '1/1'
  rotation?: number      // deg, e.g. -2, 1.5
  tape?: boolean         // adds tape decoration
  caption?: string
  className?: string
  fallbackLetter?: string  // For typographic fallback when no photo
  fallbackBg?: string      // bg color for fallback
  fallbackAccent?: string  // text color for fallback letter
  variant?: 'default' | 'collage' | 'full-bleed'
  objectPosition?: string
  priority?: boolean     // load eagerly
}

/**
 * ImageFrame — editorial image component with blur-up, tape decoration, and typographic fallbacks.
 * When no src provided, renders a branded typographic placeholder.
 */
export function ImageFrame({
  src,
  alt,
  aspectRatio = '4/3',
  rotation = 0,
  tape = false,
  caption,
  className = '',
  fallbackLetter,
  fallbackBg = '#006071',
  fallbackAccent = '#10DFE6',
  variant = 'default',
  objectPosition = 'center',
  priority = false,
}: ImageFrameProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true)
  }, [])

  const shadowClass = variant === 'collage' ? 'img-frame--collage shadow-2xl' : ''
  const tapeClass = tape ? 'img-frame--tape' : ''
  const rotateStyle = rotation ? { transform: `rotate(${rotation}deg)` } : {}

  return (
    <figure
      className={`img-frame ${shadowClass} ${tapeClass} ${className}`}
      style={rotateStyle}
    >
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: aspectRatio.replace('/', '/') }}
      >
        {src ? (
          <>
            {/* Blur placeholder */}
            <div
              className={`absolute inset-0 bg-[#DCE3E5] transition-opacity duration-500 ${loaded ? 'opacity-0' : 'opacity-100'}`}
              aria-hidden="true"
            />
            <img
              ref={imgRef}
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className={`w-full h-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              style={{ objectPosition }}
              onLoad={() => setLoaded(true)}
            />
          </>
        ) : (
          /* Typographic fallback — no fabricated photos */
          <div
            className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: fallbackBg }}
            aria-label={alt}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{ backgroundImage: "url('/branding/backgrounds/bg2.png')", backgroundSize: 'cover' }}
              aria-hidden="true"
            />
            {fallbackLetter && (
              <span
                className="font-display text-[8rem] leading-none select-none opacity-20 relative z-10"
                style={{ color: fallbackAccent }}
                aria-hidden="true"
              >
                {fallbackLetter}
              </span>
            )}
            <p className="archive-index absolute bottom-3 left-3 opacity-50" style={{ color: fallbackAccent }}>
              Ilustrasi · Visual Konsep
            </p>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="text-xs text-[#526266] mt-1.5 pl-1 italic leading-snug">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
