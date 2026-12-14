import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { MediaLightbox } from '../components/editorial/MediaLightbox'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'
import { useAuth } from '../contexts/AuthContext'
import { DEFAULT_SECTION_VISIBILITY } from '../lib/chronicle'
import { DEMO_ALBUMS } from '../lib/demoData'
import { archiveDate } from '../lib/utils'
import type { ContentMedia } from '../types/database'
import { ArrowUpRight, Camera, Expand, Film } from 'lucide-react'

interface MemoryFrame {
  id: string
  src: string
  title: string
  category: 'Behind the Scenes' | 'Random Moments' | 'Unforgettable Days' | 'Funny Moments' | 'The Little Things'
  aspect: string
  span: string
  caption: string
}

const MEMORY_FRAMES: MemoryFrame[] = [
  {
    id: 'mem-01',
    src: '/images/01-committee-gathering.jpg',
    title: 'All Together',
    category: 'Unforgettable Days',
    aspect: 'aspect-[16/10]',
    span: 'md:col-span-8',
    caption: 'The full committee gathered in one frame before the main event.',
  },
  {
    id: 'mem-02',
    src: '/images/05-editorial-portrait.jpg',
    title: 'Quiet Focus',
    category: 'The Little Things',
    aspect: 'aspect-[3/4]',
    span: 'md:col-span-4',
    caption: 'A pause between briefings — eyes on the details.',
  },
  {
    id: 'mem-03',
    src: '/images/04-bts-preparation.jpg',
    title: 'Late Night Setup',
    category: 'Behind the Scenes',
    aspect: 'aspect-[4/3]',
    span: 'md:col-span-5',
    caption: 'Cables, stage markers, and last-minute adjustments past midnight.',
  },
  {
    id: 'mem-04',
    src: '/images/06-candid-laughter.jpg',
    title: 'Unscripted Joy',
    category: 'Funny Moments',
    aspect: 'aspect-[16/10]',
    span: 'md:col-span-7',
    caption: 'When exhaustion turns into laughter nobody could have planned.',
  },
  {
    id: 'mem-05',
    src: '/images/02-team-working.jpg',
    title: 'Hands at Work',
    category: 'Random Moments',
    aspect: 'aspect-[4/3]',
    span: 'md:col-span-4',
    caption: 'Moving chairs, checking lists, and keeping everything flowing.',
  },
  {
    id: 'mem-06',
    src: '/images/09-stage-preparation.jpg',
    title: 'Lights Up',
    category: 'Behind the Scenes',
    aspect: 'aspect-[16/10]',
    span: 'md:col-span-4',
    caption: 'Testing the stage atmosphere hours before guests arrive.',
  },
  {
    id: 'mem-07',
    src: '/images/03-documentary-meeting.jpg',
    title: 'Roundtable',
    category: 'The Little Things',
    aspect: 'aspect-[4/3]',
    span: 'md:col-span-4',
    caption: 'Notebooks open, coffee cold, ideas still sharpening.',
  },
  {
    id: 'mem-08',
    src: '/images/08-empty-venue.jpg',
    title: 'Calm Before',
    category: 'Unforgettable Days',
    aspect: 'aspect-[21/9]',
    span: 'md:col-span-12',
    caption: 'The empty hall right before the doors swung open.',
  },
]

const CATEGORIES = [
  'All',
  'Behind the Scenes',
  'Random Moments',
  'Unforgettable Days',
  'Funny Moments',
  'The Little Things',
] as const

export default function ArchivePage() {
  const { settings } = useAuth()
  const avail = settings?.section_visibility?.archive ?? DEFAULT_SECTION_VISIBILITY.archive
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const filteredFrames = useMemo(
    () => (category === 'All' ? MEMORY_FRAMES : MEMORY_FRAMES.filter(f => f.category === category)),
    [category],
  )

  const lightboxItems: ContentMedia[] = useMemo(
    () =>
      filteredFrames.map((f, idx) => ({
        id: f.id,
        content_type: 'album',
        content_id: 'archive-wall',
        media_id: f.id,
        caption: `${f.title} — ${f.caption}`,
        sort_order: idx,
        created_at: '2026-10-15T00:00:00Z',
        media: {
          id: f.id,
          bucket_name: 'activity-media',
          storage_path: f.src,
          file_name: f.title,
          mime_type: 'image/jpeg',
          media_type: 'image',
          size_bytes: null,
          file_size_bytes: 0,
          width: null,
          height: null,
          duration_seconds: null,
          alt_text: f.title,
          caption: f.caption,
          is_published: true,
          uploaded_by: null,
          created_at: '2026-10-15T00:00:00Z',
          updated_at: '2026-10-15T00:00:00Z',
          signed_url: f.src,
        },
      })),
    [filteredFrames],
  )

  return (
    <AppShell>
      <section className="bg-[#042A33] text-white min-h-screen relative overflow-hidden">
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 relative z-10 space-y-12">
          {/* Visual-First Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-8">
            <div className="space-y-2">
              <span className="font-mono text-xs tracking-[0.28em] text-[#10DFE6] uppercase flex items-center gap-2">
                <Camera size={14} /> VISUAL-FIRST MEMORY ARCHIVE
              </span>
              <h1 className="font-display text-5xl sm:text-7xl leading-[0.9]">
                Frames We <span className="italic text-[#F78C28]">Kept</span>
              </h1>
              <p className="font-arabic text-2xl text-[#10DFE6]/75" lang="ar">أرشيف الذكريات والصور</p>
            </div>
            <p className="text-xs sm:text-sm text-white/65 max-w-sm leading-relaxed">
              Click any photograph to enter fullscreen gallery mode. Filter by mood, behind-the-scenes work, or unscripted days.
            </p>
          </div>

          {avail === 'coming_later' || avail === 'hidden' ? (
            <SectionPlaceholder availability={avail} sectionName="Memory Archive" />
          ) : (
            <>
              {/* Category Pills */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors ${
                      category === cat
                        ? 'bg-[#F78C28] text-white border-[#F78C28] font-bold'
                        : 'border-white/20 text-white/75 hover:border-[#10DFE6]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Horizontal Image Sequence — The Unfolding Reel */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.25em] text-[#10DFE6] uppercase">
                    HORIZONTAL SEQUENCE · SCROLL REEL →
                  </span>
                  <span className="font-mono text-[10px] text-white/45">
                    {filteredFrames.length} FRAMES
                  </span>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar">
                  {filteredFrames.map((frame, idx) => (
                    <button
                      key={`reel-${frame.id}`}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="snap-start shrink-0 w-[78vw] sm:w-[380px] aspect-[16/10] relative overflow-hidden border border-white/20 hover:border-[#F78C28] group text-left transition-colors"
                    >
                      <img
                        src={frame.src}
                        alt={frame.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#042A33]/90 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 font-mono text-[10px] bg-[#042A33]/85 text-[#F78C28] px-2 py-0.5">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="absolute bottom-3 left-4 right-4">
                        <p className="font-display text-xl text-white">{frame.title}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Asymmetric Oversized Photography Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                {filteredFrames.map((frame, idx) => (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className={`${frame.span} ${frame.aspect} group relative overflow-hidden bg-[#004652] border border-white/15 hover:border-[#10DFE6] text-left transition-all duration-500`}
                  >
                    <img
                      src={frame.src}
                      alt={frame.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042A33]/90 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                    <span className="absolute top-4 right-4 w-9 h-9 bg-[#042A33]/80 border border-white/25 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand size={15} />
                    </span>

                    <div className="absolute bottom-5 left-5 right-5 space-y-1">
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#10DFE6] uppercase block">
                        {frame.category}
                      </span>
                      <h2 className="font-display text-2xl md:text-3xl text-white">{frame.title}</h2>
                      <p className="text-xs text-white/70 line-clamp-1">{frame.caption}</p>
                    </div>
                  </button>
                ))}
              </div>

              {/* Documentary Photo Rolls & Video Collections */}
              <div className="pt-10 border-t border-white/15 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.25em] text-[#F78C28] uppercase flex items-center gap-2">
                    <Film size={14} /> CURATED PHOTO ROLLS &amp; VIDEO VAULT
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {DEMO_ALBUMS.map((alb, i) => (
                    <Link
                      key={alb.id}
                      to={`/archive/${alb.slug}`}
                      className="group bg-[#004652]/40 border border-white/15 hover:border-[#10DFE6] overflow-hidden transition-colors"
                    >
                      <div className="aspect-[16/10] relative overflow-hidden">
                        <img
                          src={alb.cover_media?.signed_url || '/images/02-team-working.jpg'}
                          alt={alb.title}
                          className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <span className="absolute top-2.5 left-2.5 bg-[#042A33]/85 text-[#10DFE6] font-mono text-[10px] px-2 py-0.5">
                          ROLL 0{i + 1}
                        </span>
                      </div>
                      <div className="p-4 flex items-center justify-between gap-2">
                        <div>
                          <h3 className="font-display text-xl text-white group-hover:text-[#10DFE6] transition-colors">
                            {alb.title}
                          </h3>
                          <p className="font-mono text-[10px] text-white/50">{archiveDate(alb.album_date)}</p>
                        </div>
                        <ArrowUpRight size={15} className="text-[#10DFE6] shrink-0" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {lightboxIdx !== null && (
        <MediaLightbox
          items={lightboxItems}
          startIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </AppShell>
  )
}
