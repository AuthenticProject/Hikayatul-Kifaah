import { useState } from 'react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { formatDate } from '../../lib/utils'
import { useMemoryWall } from '../../lib/useChronicleData'

const DEMO_SUBS = [
  { id: 'sub-01', title: '[DEMO] Photos from Friday gathering', contributor: 'Demo Contributor 1', date: '2026-10-05', status: 'pending_review' as const, files: 5 },
  { id: 'sub-02', title: '[DEMO] Behind the scenes – Programme setup', contributor: 'Demo Contributor 2', date: '2026-10-12', status: 'pending_review' as const, files: 3 },
  { id: 'sub-03', title: '[DEMO] Community outreach candids', contributor: 'Demo Contributor 3', date: '2026-09-11', status: 'approved' as const, files: 8 },
]

export default function AdminSubmissions() {
  const { entries: memories, loading, moderateMemory } = useMemoryWall(true)
  const [busyId, setBusyId] = useState<string | null>(null)

  const handleModerate = async (id: string, status: 'approved' | 'rejected') => {
    setBusyId(id)
    await moderateMemory(id, status)
    setBusyId(null)
  }

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h1 className="font-display text-3xl text-[#111D20]">Submissions &amp; Moderation</h1>
        <p className="text-[#526266] text-sm">
          Review contributor uploads and moderate Memory Wall messages before publication.
        </p>

        <div className="border border-[#DCE3E5] rounded-sm divide-y divide-[#DCE3E5] bg-white">
          {DEMO_SUBS.map(s => (
            <div key={s.id} className="flex items-center gap-4 px-4 py-4 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{s.title}</p>
                <p className="text-xs text-[#526266]">{s.contributor} · {formatDate(s.date)} · {s.files} files</p>
              </div>
              <Badge variant={s.status === 'approved' ? 'published' : 'pending'}>
                {s.status.replace('_', ' ')}
              </Badge>
              <div className="flex gap-2 shrink-0">
                <Button size="sm" variant="secondary">Review</Button>
                {s.status === 'pending_review' && (
                  <>
                    <Button size="sm" variant="primary">Approve</Button>
                    <Button size="sm" variant="danger">Reject</Button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Memory Wall Moderation Queue */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#111D20]">Memory Wall Moderation</h2>
          <span className="archive-index text-[#526266]">{memories.length} total</span>
        </div>

        {loading ? (
          <div className="p-6 text-xs text-[#526266] border border-[#DCE3E5]">Loading Memory Wall queue…</div>
        ) : memories.length === 0 ? (
          <div className="p-6 text-xs text-[#526266] border border-[#DCE3E5]">No Memory Wall submissions yet.</div>
        ) : (
          <div className="border border-[#DCE3E5] rounded-sm divide-y divide-[#DCE3E5] bg-white">
            {memories.map(m => (
              <div key={m.id} className="flex flex-col sm:flex-row sm:items-center gap-4 px-4 py-4 text-sm">
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-[#111D20] leading-snug">“{m.message}”</p>
                  <p className="text-xs text-[#526266]">
                    {m.author?.full_name || 'Committee Member'} · {formatDate(m.created_at)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={m.status === 'approved' ? 'published' : m.status === 'rejected' ? 'draft' : 'pending'}>
                    {m.status}
                  </Badge>
                  {m.status !== 'approved' && (
                    <Button
                      size="sm"
                      variant="primary"
                      disabled={busyId === m.id}
                      onClick={() => handleModerate(m.id, 'approved')}
                    >
                      Approve
                    </Button>
                  )}
                  {m.status !== 'rejected' && (
                    <Button
                      size="sm"
                      variant="danger"
                      disabled={busyId === m.id}
                      onClick={() => handleModerate(m.id, 'rejected')}
                    >
                      Reject
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
