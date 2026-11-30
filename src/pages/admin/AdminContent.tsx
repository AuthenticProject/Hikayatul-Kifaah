import { useState } from 'react'
import { useActivities, useJournalEntries, useTimelineEvents } from '../../lib/useChronicleData'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { formatDate, categoryLabel } from '../../lib/utils'

type Tab = 'journal' | 'activities' | 'timeline'

export default function AdminContent() {
  const [tab, setTab] = useState<Tab>('journal')
  const { data: journals, loading: jLoading } = useJournalEntries(true)
  const { data: activities, loading: aLoading } = useActivities(true)
  const { data: timeline, loading: tLoading } = useTimelineEvents(true)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#111D20]">Content Manager</h1>
        <Button size="sm">+ New Entry</Button>
      </div>

      <div className="flex gap-2">
        {(['journal', 'activities', 'timeline'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 text-xs border rounded-sm transition-colors capitalize ${
              tab === t ? 'bg-[#006071] text-white border-[#006071]' : 'border-[#DCE3E5] text-[#526266]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {(jLoading || aLoading || tLoading) ? (
        <div className="p-8 text-center text-xs text-[#526266] border border-[#DCE3E5]">Loading content records…</div>
      ) : (
        <div className="border border-[#DCE3E5] rounded-sm divide-y divide-[#DCE3E5] bg-white">
          {tab === 'journal' && journals.map(e => (
            <div key={e.id} className="flex items-center gap-4 px-4 py-3 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{e.title}</p>
                <p className="text-xs text-[#526266]">
                  {formatDate(e.entry_date)} · {categoryLabel(e.category)}
                  {e.is_featured ? ' · Featured' : ''}
                </p>
              </div>
              <Badge variant={e.status === 'published' ? 'published' : 'draft'}>{e.status}</Badge>
              <Button size="sm" variant="ghost">Edit</Button>
            </div>
          ))}

          {tab === 'activities' && activities.map(a => (
            <div key={a.id} className="flex items-center gap-4 px-4 py-3 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{a.title}</p>
                <p className="text-xs text-[#526266]">{formatDate(a.activity_date)} · {a.location}</p>
              </div>
              <Badge variant={a.status === 'published' ? 'published' : 'draft'}>{a.status}</Badge>
              <Button size="sm" variant="ghost">Edit</Button>
            </div>
          ))}

          {tab === 'timeline' && timeline.map(ev => (
            <div key={ev.id} className="flex items-center gap-4 px-4 py-3 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{ev.title}</p>
                <p className="text-xs text-[#526266]">{formatDate(ev.event_date)} · {ev.phase_label}</p>
              </div>
              <Badge variant={ev.status === 'published' ? 'published' : 'draft'}>{ev.status}</Badge>
              <Button size="sm" variant="ghost">Edit</Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
