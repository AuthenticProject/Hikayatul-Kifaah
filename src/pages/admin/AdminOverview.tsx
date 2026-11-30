import { DEMO_ACTIVITIES, DEMO_JOURNAL_ENTRIES } from '../../lib/demoData'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { formatDate } from '../../lib/utils'

export default function AdminOverview() {
  const pendingSubmissions = 3  // demo count
  const pendingGuestbook   = 2

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl text-[#111D20]">Admin Studio</h1>
        <p className="text-[#526266] text-sm mt-1">Overview of content, submissions, and moderation.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Published Activities', value: DEMO_ACTIVITIES.length, to: '/admin/content', color: 'text-[#006071]' },
          { label: 'Journal Entries',       value: DEMO_JOURNAL_ENTRIES.length, to: '/admin/content', color: 'text-[#006071]' },
          { label: 'Pending Submissions',   value: pendingSubmissions, to: '/admin/submissions', color: 'text-amber-600' },
          { label: 'Pending Guestbook',     value: pendingGuestbook, to: '/admin/content', color: 'text-amber-600' },
        ].map(({ label, value, to, color }) => (
          <Link key={label} to={to} className="border border-[#DCE3E5] rounded-sm p-5 hover:border-[#006071]/30 transition-colors">
            <p className={`font-display text-3xl ${color}`}>{value}</p>
            <p className="text-xs text-[#526266] mt-1">{label}</p>
          </Link>
        ))}
      </div>

      {/* Recent activities */}
      <section>
        <h2 className="font-display text-xl text-[#111D20] mb-4">Recent Activities</h2>
        <div className="border border-[#DCE3E5] rounded-sm divide-y divide-[#DCE3E5]">
          {DEMO_ACTIVITIES.map(a => (
            <div key={a.id} className="flex items-center justify-between px-4 py-3 text-sm">
              <div>
                <p className="font-medium text-[#111D20]">{a.title}</p>
                <p className="text-xs text-[#526266]">{formatDate(a.activity_date)} · {a.location}</p>
              </div>
              <Badge variant={a.status as 'published'}>{a.status}</Badge>
            </div>
          ))}
        </div>
      </section>

      {/* Demo notice */}
      <div className="text-xs text-[#526266]/60 italic p-4 border border-[#DCE3E5] rounded-sm">
        [DEMO] Full CRUD operations, inline editing, submission review panel, guestbook moderation, revision history, and audit logs are available when Supabase is connected.
      </div>
    </div>
  )
}
