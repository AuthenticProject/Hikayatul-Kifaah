import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { ReactionBar } from '../components/editorial/ReactionBar'
import { MediaLightbox } from '../components/editorial/MediaLightbox'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import { DEMO_ALBUMS } from '../lib/demoData'
import { formatDate } from '../lib/utils'
import { ArrowLeft, Image as ImageIcon } from 'lucide-react'
import NotFoundPage from './NotFoundPage'
import type { ContentMedia } from '../types/database'

export default function AlbumPage() {
  const { album } = useParams<{ album: string }>()
  const item = DEMO_ALBUMS.find(a => a.slug === album)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (!item) return <NotFoundPage />

  // Demo gallery frames for active ongoing collection
  const mockMediaItems: ContentMedia[] = [
    {
      id: 'med-01',
      content_type: 'album',
      content_id: item.id,
      media_id: 'm1',
      caption: 'Briefing session notes and discussion',
      sort_order: 1,
      created_at: '',
    },
    {
      id: 'med-02',
      content_type: 'album',
      content_id: item.id,
      media_id: 'm2',
      caption: 'Committee members assembling documentation',
      sort_order: 2,
      created_at: '',
    },
    {
      id: 'med-03',
      content_type: 'album',
      content_id: item.id,
      media_id: 'm3',
      caption: 'Quiet focus during break intervals',
      sort_order: 3,
      created_at: '',
    },
    {
      id: 'med-04',
      content_type: 'album',
      content_id: item.id,
      media_id: 'm4',
      caption: 'Field crew coordinating equipment',
      sort_order: 4,
      created_at: '',
    },
  ]

  return (
    <AppShell>
      <EditorialHero
        title={item.title}
        badge="KIIFAH · Archival Collection"
        archiveIndex="06 — ARCHIVE REPOSITORY"
        subtitle={item.description}
        date={formatDate(item.album_date)}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-12">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-[#DCE3E5] pb-4">
          <Link
            to="/archive"
            className="text-xs archive-index text-[#006071] hover:text-[#004652] inline-flex items-center gap-1.5 font-bold"
          >
            <ArrowLeft size={13} /> Back to Archive Collections
          </Link>
          <span className="text-xs font-mono text-[#526266]">COLLECTION REF: {item.slug.toUpperCase()}</span>
        </div>

        {/* Collection Overview Bar */}
        <div className="bg-white border border-[#DCE3E5] p-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <span className="text-[10px] archive-index text-[#526266] block">COLLECTION CURATOR</span>
            <span className="font-semibold text-[#111D20]">KIIFAH Media & Creatives Division</span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] archive-index text-[#526266] block">DOCUMENTARY RECORD</span>
            <span className="font-medium text-[#111D20]">Archived under restricted committee access</span>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] archive-index text-[#526266] block">ARCHIVE PERMISSION</span>
            <span className="text-emerald-700 font-semibold">Authorised Download Available</span>
          </div>
        </div>

        {/* Contact Sheet / Asymmetrical Documentary Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-[#111D20]">Curated Frames ({mockMediaItems.length})</h2>
            <span className="text-xs text-[#526266] italic">Click any frame to inspect</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockMediaItems.map((med, idx) => (
              <div
                key={med.id}
                onClick={() => setLightboxIndex(idx)}
                className="group cursor-pointer bg-white border border-[#DCE3E5] p-3 space-y-3 hover:border-[#006071] transition-all"
              >
                {/* Simulated Film Frame */}
                <div className="film-frame aspect-[4/3] flex flex-col justify-between p-4 text-white bg-[#004652] relative overflow-hidden">
                  <div className="flex justify-between items-start text-[9px] archive-index text-white/50">
                    <span>FRAME 0{idx + 1}</span>
                    <MapleLeafMotif variant="single" size="xs" opacity={0.5} />
                  </div>
                  <div className="text-center">
                    <ImageIcon size={24} className="mx-auto text-[#10DFE6]/80 mb-1" />
                    <span className="text-[10px] text-white/60">35mm Archival Capture</span>
                  </div>
                  <span className="text-[9px] archive-index text-[#10DFE6]">EXP 2026/27</span>
                </div>

                <div className="space-y-1 text-xs">
                  <p className="font-medium text-[#111D20] line-clamp-1">{med.caption}</p>
                  <p className="text-[10px] archive-index text-[#526266]">SHOT REF #{String(idx + 1).padStart(3, '0')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reaction & Action Bar */}
        <div className="border-t border-[#DCE3E5] pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display text-xl text-[#111D20]">Collection Reactions</h3>
            <p className="text-xs text-[#526266]">Support the media cadre who documented this gathering.</p>
          </div>
          <ReactionBar
            counts={item.reaction_counts ?? { like: 0, support: 0, inspiring: 0 }}
            myReactions={item.my_reactions ?? []}
            onReact={t => console.log('react', t)}
            onUnreact={t => console.log('unreact', t)}
          />
        </div>

        {/* Lightbox modal if open */}
        {lightboxIndex !== null && (
          <MediaLightbox
            items={mockMediaItems}
            startIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </div>
    </AppShell>
  )
}
