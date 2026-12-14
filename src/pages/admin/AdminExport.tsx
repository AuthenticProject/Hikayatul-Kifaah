import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { recordAuditEvent, useCmsData } from '../../lib/cmsStore'
import {
  Archive,
  BookOpen,
  Calendar,
  Download,
  FileJson,
  Image as ImageIcon,
  Layers,
  ShieldAlert,
  Users,
} from 'lucide-react'

function downloadJson(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default function AdminExport() {
  const { profile, isDemoMode } = useAuth()
  const { journals, activities, members, divisions, timeline, albums, mediaAssets } = useCmsData()
  const [lastExported, setLastExported] = useState<string | null>(null)

  const handleExport = async (key: string, label: string, data: unknown[]) => {
    const timestamp = new Date().toISOString().slice(0, 10)
    const payload = {
      exported_at: new Date().toISOString(),
      version: '1.0',
      source: 'Hikayatul Kifaah Digital Archive',
      dataset: key,
      count: data.length,
      data,
    }
    downloadJson(`kifaah-${key}-${timestamp}.json`, payload)
    setLastExported(`${label} (${data.length} records)`)
    await recordAuditEvent(profile, isDemoMode, 'archive.export', key, `export-${timestamp}`, {
      dataset: key,
      count: data.length,
    })
  }

  const handleFullBundleExport = async () => {
    const timestamp = new Date().toISOString().slice(0, 10)
    const bundle = {
      exported_at: new Date().toISOString(),
      version: '1.0',
      source: 'Hikayatul Kifaah Digital Archive — Full Preservation Bundle',
      counts: {
        journals: journals.length,
        activities: activities.length,
        timeline: timeline.length,
        albums: albums.length,
        members: members.length,
        divisions: divisions.length,
        media_metadata: mediaAssets.length,
      },
      data: {
        journals,
        activities,
        timeline,
        albums,
        members: members.map(({ id, full_name, role_title, bio, quote, is_featured, divisions: divs }) => ({
          id,
          full_name,
          role_title,
          bio,
          quote,
          is_featured,
          divisions: divs?.map(d => d.name) ?? [],
        })),
        divisions,
        media_metadata: mediaAssets.map(({ id, file_name, media_type, bucket_name, alt_text, caption, created_at }) => ({
          id,
          file_name,
          media_type,
          bucket_name,
          alt_text,
          caption,
          created_at,
        })),
      },
    }
    downloadJson(`kifaah-full-archive-${timestamp}.json`, bundle)
    setLastExported(`Full Archive Bundle`)
    await recordAuditEvent(profile, isDemoMode, 'archive.export_all', 'full_bundle', `bundle-${timestamp}`, {
      total_records:
        journals.length + activities.length + timeline.length + albums.length + members.length + divisions.length,
    })
  }

  const datasets = [
    {
      key: 'journals',
      label: 'Journal Entries',
      desc: 'Dispatches, categories, excerpts, and markdown narratives.',
      count: journals.length,
      Icon: BookOpen,
      data: journals,
    },
    {
      key: 'activities',
      label: 'Activities & Events',
      desc: 'Programme records, dates, locations, and summaries.',
      count: activities.length,
      Icon: Calendar,
      data: activities,
    },
    {
      key: 'timeline',
      label: 'Timeline Milestones',
      desc: 'Chronological phase markers and story milestones.',
      count: timeline.length,
      Icon: Layers,
      data: timeline,
    },
    {
      key: 'albums',
      label: 'Archive Albums',
      desc: 'Photo roll collections and documentary album metadata.',
      count: albums.length,
      Icon: Archive,
      data: albums,
    },
    {
      key: 'members',
      label: 'Committee Members',
      desc: 'Roster profiles, roles, quotes, and division memberships (no private emails/auth data).',
      count: members.length,
      Icon: Users,
      data: members.map(({ id, full_name, role_title, bio, quote, is_featured, divisions: divs }) => ({
        id,
        full_name,
        role_title,
        bio,
        quote,
        is_featured,
        divisions: divs?.map(d => d.name) ?? [],
      })),
    },
    {
      key: 'media-metadata',
      label: 'Media Asset Registry',
      desc: 'File names, types, captions, and alt text (no signed URLs or private paths).',
      count: mediaAssets.length,
      Icon: ImageIcon,
      data: mediaAssets.map(({ id, file_name, media_type, bucket_name, alt_text, caption, created_at }) => ({
        id,
        file_name,
        media_type,
        bucket_name,
        alt_text,
        caption,
        created_at,
      })),
    },
  ]

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE3E5] pb-5">
        <div>
          <span className="archive-index text-[#006071] font-semibold block">PRESERVATION &amp; BACKUP</span>
          <h1 className="font-display text-3xl text-[#111D20] mt-1">Digital Archive Export</h1>
          <p className="text-sm text-[#526266] mt-1">
            Export structured chronicle metadata for long-term committee preservation. Private credentials and signed URLs are excluded.
          </p>
        </div>

        <button
          type="button"
          onClick={handleFullBundleExport}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#006071] hover:bg-[#004652] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          <FileJson size={15} />
          Export Full Bundle (.json)
        </button>
      </div>

      {lastExported && (
        <div role="status" className="p-3.5 bg-[#E3F5F7] border border-[#006071]/30 text-[#006071] text-xs font-medium">
          Downloaded JSON archive for <strong>{lastExported}</strong> and recorded in the Audit Log.
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {datasets.map(({ key, label, desc, count, Icon, data }) => (
          <div
            key={key}
            className="bg-white border border-[#DCE3E5] p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-[#006071]/10 text-[#006071] flex items-center justify-center shrink-0">
                  <Icon size={17} />
                </div>
                <div>
                  <h2 className="font-display text-xl text-[#111D20]">{label}</h2>
                  <p className="text-xs text-[#526266] mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
              <span className="font-mono text-xs bg-[#F8F8F8] border border-[#DCE3E5] px-2 py-1 text-[#006071] shrink-0">
                {count}
              </span>
            </div>

            <div className="flex justify-end pt-2 border-t border-[#DCE3E5]/60">
              <button
                type="button"
                onClick={() => handleExport(key, label, data)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[#006071]/30 text-[#006071] hover:bg-[#006071] hover:text-white text-xs font-medium transition-colors"
              >
                <Download size={13} />
                Download JSON
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#FFF9F2] border border-[#F78C28]/40 p-5 flex items-start gap-3">
        <ShieldAlert size={18} className="text-[#D9681E] shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-[#526266] leading-relaxed">
          <p className="font-semibold text-[#111D20]">Original Media Files &amp; Database Snapshots</p>
          <p>
            Browser exports include structured JSON metadata only. For full preservation of original high-resolution photographs and videos, run a periodic snapshot of the Supabase Storage buckets (<code>journal-media</code>, <code>activity-media</code>, <code>member-avatars</code>, <code>chronicle-private</code>) and enable Point-in-Time Recovery (PITR) in Supabase.
          </p>
        </div>
      </div>
    </div>
  )
}
