import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { formatDate } from '../../lib/utils'

const DEMO_SUBS = [
  { id: 'sub-01', title: '[DEMO] Photos from Friday gathering', contributor: 'Demo Contributor 1', date: '2026-10-05', status: 'pending_review' as const, files: 5 },
  { id: 'sub-02', title: '[DEMO] Behind the scenes – Programme setup', contributor: 'Demo Contributor 2', date: '2026-10-12', status: 'pending_review' as const, files: 3 },
  { id: 'sub-03', title: '[DEMO] Community outreach candids', contributor: 'Demo Contributor 3', date: '2026-09-11', status: 'approved' as const, files: 8 },
]

export default function AdminSubmissions() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-[#111D20]">Submissions</h1>
      <p className="text-[#526266] text-sm">Review contributor submissions. Approval does not publish — a separate publish action is required.</p>

      <div className="border border-[#DCE3E5] rounded-sm divide-y divide-[#DCE3E5]">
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

      <p className="text-xs text-[#526266]/60 italic">[DEMO] Full review panel, media preview, metadata editing, and publish-to-journal/archive flows are available with Supabase connected.</p>
    </div>
  )
}
