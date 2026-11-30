import { useMemo, useState } from 'react'
import { useCmsData } from '../../lib/cmsStore'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { formatDate } from '../../lib/utils'
import { Search } from 'lucide-react'

const PAGE_SIZE = 15

export default function AdminAuditLog() {
  const { auditLogs, loading } = useCmsData()
  const [search, setSearch] = useState('')
  const [tableFilter, setTableFilter] = useState('all')
  const [page, setPage] = useState(1)

  const tables = useMemo(() => ['all', ...Array.from(new Set(auditLogs.map(l => l.target_table)))], [auditLogs])

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return auditLogs.filter(l => {
      const matchT = tableFilter === 'all' || l.target_table === tableFilter
      const summary = JSON.stringify(l.metadata || {}).toLowerCase()
      const matchQ = !q || l.action.toLowerCase().includes(q) || summary.includes(q) || (l.actor?.full_name || '').toLowerCase().includes(q)
      return matchT && matchQ
    })
  }, [auditLogs, tableFilter, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="font-display text-3xl text-[#111D20]">Audit Log</h1>
        <p className="text-xs text-[#526266] mt-0.5">
          Immutable administrative trail recording content creation, edits, publication, deletions, and media actions.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-1.5 flex-wrap">
          {tables.map(t => (
            <button
              key={t}
              onClick={() => { setTableFilter(t); setPage(1) }}
              className={`px-2.5 py-1 text-[11px] archive-index border ${
                tableFilter === t ? 'bg-[#006071] text-white border-[#006071]' : 'bg-white border-[#DCE3E5] text-[#526266]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative min-w-60">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#526266]" />
          <input
            type="search"
            placeholder="Search action, actor, or target…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#DCE3E5] focus:outline-none focus:border-[#006071]"
          />
        </div>
      </div>

      {loading ? (
        <div className="space-y-2">{[1, 2, 3, 4].map(n => <div key={n} className="h-12 bg-white border border-[#DCE3E5] animate-shimmer" />)}</div>
      ) : paged.length === 0 ? (
        <div className="p-10 text-center bg-white border border-dashed border-[#DCE3E5] text-sm text-[#526266]">
          No audit events match your filter.
        </div>
      ) : (
        <div className="border border-[#DCE3E5] bg-white divide-y divide-[#DCE3E5]">
          {paged.map(log => {
            const detail =
              (log.metadata?.title as string) ||
              (log.metadata?.full_name as string) ||
              (log.metadata?.file_name as string) ||
              (log.metadata?.name as string) ||
              (log.metadata?.summary as string) ||
              log.target_id
            return (
              <div key={log.id} className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[#111D20] font-medium truncate">
                    <span className="font-mono text-[#006071] mr-2">{log.action}</span>
                    <span>{detail}</span>
                  </p>
                  <p className="text-[#526266]">
                    Actor: {log.actor?.full_name || 'System'} · {new Date(log.created_at).toLocaleString()} ({formatDate(log.created_at)})
                  </p>
                </div>
                <Badge variant="neutral">{log.target_table}</Badge>
              </div>
            )
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[#526266]">
          <span>Page {page} of {totalPages}</span>
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
            <Button size="sm" variant="ghost" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
          </div>
        </div>
      )}
    </div>
  )
}
