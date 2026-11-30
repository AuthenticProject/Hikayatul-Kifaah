import { Link } from 'react-router-dom'
import { useCmsData } from '../../lib/cmsStore'
import { useMemoryWall } from '../../lib/useChronicleData'
import { Badge } from '../../components/ui/Badge'
import { formatDate } from '../../lib/utils'
import { Plus, Inbox, Image, Settings } from 'lucide-react'

export default function AdminOverview() {
  const { journals, activities, members, mediaAssets, auditLogs, loading } = useCmsData()
  const { entries: memories } = useMemoryWall(true)

  const draftAndPendingCount =
    journals.filter(j => j.status === 'draft' || j.status === 'pending_review').length +
    activities.filter(a => a.status === 'draft' || a.status === 'pending_review').length
  const pendingMemories = memories.filter(m => m.status === 'pending').length

  const publishedJournals = journals.filter(j => j.status === 'published').length
  const publishedActivities = activities.filter(a => a.status === 'published').length

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-[#111D20]">Admin Studio Overview</h1>
          <p className="text-[#526266] text-sm mt-1">
            Live snapshot of the Hikayatul Kifaah digital archive, content workflow, and audit trail.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/content"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#006071] text-white text-xs font-semibold hover:bg-[#004652] transition-colors"
          >
            <Plus size={13} /> Manage Content
          </Link>
          <Link
            to="/admin/media"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DCE3E5] text-[#111D20] text-xs font-semibold hover:border-[#006071] transition-colors"
          >
            <Image size={13} /> Upload Media
          </Link>
          <Link
            to="/admin/submissions"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DCE3E5] text-[#111D20] text-xs font-semibold hover:border-[#006071] transition-colors"
          >
            <Inbox size={13} /> Review Queue
          </Link>
          <Link
            to="/admin/settings"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DCE3E5] text-[#111D20] text-xs font-semibold hover:border-[#006071] transition-colors"
          >
            <Settings size={13} /> Homepage Editor
          </Link>
        </div>
      </div>

      {/* Stat cards from actual database / CMS store */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5].map(n => (
            <div key={n} className="h-24 bg-white border border-[#DCE3E5] animate-shimmer" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'Journal Entries', value: journals.length, to: '/admin/content', color: 'text-[#006071]' },
            { label: 'Activities', value: activities.length, to: '/admin/content', color: 'text-[#006071]' },
            { label: 'Committee Members', value: members.length, to: '/admin/members', color: 'text-[#006071]' },
            { label: 'Media Assets', value: mediaAssets.length, to: '/admin/media', color: 'text-[#006071]' },
            { label: 'Draft / Pending', value: draftAndPendingCount + pendingMemories, to: '/admin/submissions', color: 'text-[#D9681E]' },
          ].map(({ label, value, to, color }) => (
            <Link
              key={label}
              to={to}
              className="bg-white border border-[#DCE3E5] p-5 hover:border-[#006071]/40 transition-colors"
            >
              <p className={`font-display text-3xl ${color}`}>{value}</p>
              <p className="text-xs text-[#526266] mt-1">{label}</p>
            </Link>
          ))}
        </div>
      )}

      {/* Publication Overview & Recent Activity */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white border border-[#DCE3E5] p-6 space-y-4">
          <h2 className="font-display text-xl text-[#111D20]">Publication Overview</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-[#DCE3E5]">
              <span className="text-[#526266]">Published Journal Dispatches</span>
              <span className="font-mono font-semibold text-[#006071]">{publishedJournals} / {journals.length}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#DCE3E5]">
              <span className="text-[#526266]">Published Activities</span>
              <span className="font-mono font-semibold text-[#006071]">{publishedActivities} / {activities.length}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#DCE3E5]">
              <span className="text-[#526266]">Pending Memory Wall Notes</span>
              <span className="font-mono font-semibold text-[#D9681E]">{pendingMemories}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[#526266]">Active Committee Cadre</span>
              <span className="font-mono font-semibold text-[#006071]">{members.filter(m => m.is_active).length}</span>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 bg-white border border-[#DCE3E5] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-[#111D20]">Recent Administrative Activity</h2>
            <Link to="/admin/audit-log" className="text-xs archive-index text-[#006071] hover:underline">
              View Full Log →
            </Link>
          </div>
          {auditLogs.length === 0 ? (
            <p className="text-xs text-[#526266] italic py-4">No administrative actions recorded yet.</p>
          ) : (
            <div className="divide-y divide-[#DCE3E5]">
              {auditLogs.slice(0, 6).map(log => (
                <div key={log.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <div className="min-w-0">
                    <p className="font-medium text-[#111D20] truncate">
                      <span className="font-mono text-[#006071] mr-2">{log.action}</span>
                      {(log.metadata?.title as string) || (log.metadata?.full_name as string) || (log.metadata?.file_name as string) || (log.metadata?.summary as string) || log.target_table}
                    </p>
                    <p className="text-[#526266]">
                      {log.actor?.full_name || 'System'} · {formatDate(log.created_at)}
                    </p>
                  </div>
                  <Badge variant="neutral">{log.target_table}</Badge>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
