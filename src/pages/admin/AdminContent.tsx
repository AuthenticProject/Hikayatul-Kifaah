import { useMemo, useState } from 'react'
import { useCmsData } from '../../lib/cmsStore'
import { RichContentEditor } from '../../components/admin/RichContentEditor'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { formatDate, categoryLabel } from '../../lib/utils'
import type { Activity, Album, ContentStatus, JournalCategory, JournalEntry, TimelineEvent } from '../../types/database'
import { Plus, Search, Trash2, Edit2, CheckCircle2, AlertCircle } from 'lucide-react'

type Tab = 'journal' | 'activities' | 'timeline' | 'albums'
const STATUS_FILTERS: (ContentStatus | 'all')[] = ['all', 'draft', 'pending_review', 'published', 'archived']
const JOURNAL_CATS: JournalCategory[] = [
  'behind_the_scenes', 'random_moments', 'candid', 'little_stories', 'kifaah_notes', 'photo_dumps', 'hall_of_moments',
]
const PAGE_SIZE = 8

export default function AdminContent() {
  const {
    journals, activities, timeline, albums, mediaAssets, loading, error,
    saveJournal, deleteJournal,
    saveActivity, deleteActivity,
    saveTimelineEvent, deleteTimelineEvent,
    saveAlbum, deleteAlbum,
  } = useCmsData()

  const [tab, setTab] = useState<Tab>('journal')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ContentStatus | 'all'>('all')
  const [page, setPage] = useState(1)
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null)

  // Modal / Drawer editor state
  const [editingJournal, setEditingJournal] = useState<Partial<JournalEntry> | null>(null)
  const [editingActivity, setEditingActivity] = useState<Partial<Activity> | null>(null)
  const [editingTimeline, setEditingTimeline] = useState<Partial<TimelineEvent> | null>(null)
  const [editingAlbum, setEditingAlbum] = useState<Partial<Album> | null>(null)
  const [saving, setSaving] = useState(false)

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState<{ type: Tab; id: string; title: string } | null>(null)
  const [deleting, setDeleting] = useState(false)

  const notify = (type: 'ok' | 'err', msg: string) => {
    setFeedback({ type, msg })
    setTimeout(() => setFeedback(null), 4000)
  }

  const filteredList = useMemo(() => {
    const q = search.toLowerCase()
    const matchStatus = (s: ContentStatus) => statusFilter === 'all' || s === statusFilter
    if (tab === 'journal') {
      return journals.filter(j => matchStatus(j.status) && (!q || j.title.toLowerCase().includes(q) || j.excerpt.toLowerCase().includes(q)))
    }
    if (tab === 'activities') {
      return activities.filter(a => matchStatus(a.status) && (!q || a.title.toLowerCase().includes(q) || a.location.toLowerCase().includes(q)))
    }
    if (tab === 'timeline') {
      return timeline.filter(t => matchStatus(t.status) && (!q || t.title.toLowerCase().includes(q) || t.phase_label.toLowerCase().includes(q)))
    }
    return albums.filter(alb => matchStatus(alb.status) && (!q || alb.title.toLowerCase().includes(q) || alb.description.toLowerCase().includes(q)))
  }, [tab, search, statusFilter, journals, activities, timeline, albums])

  const totalPages = Math.max(1, Math.ceil(filteredList.length / PAGE_SIZE))
  const pagedItems = filteredList.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const openNew = () => {
    if (tab === 'journal') setEditingJournal({ title: '', excerpt: '', body_markdown: '', category: 'kifaah_notes', tags: [], entry_date: new Date().toISOString().slice(0, 10), status: 'draft', is_featured: false })
    if (tab === 'activities') setEditingActivity({ title: '', summary: '', body_markdown: '', activity_date: new Date().toISOString().slice(0, 10), location: '', status: 'draft' })
    if (tab === 'timeline') setEditingTimeline({ title: '', event_date: new Date().toISOString().slice(0, 10), phase_label: 'Phase 2 — Active Service', description: '', status: 'draft', sort_order: timeline.length + 1 })
    if (tab === 'albums') setEditingAlbum({ title: '', description: '', category: 'formal', album_date: new Date().toISOString().slice(0, 10), status: 'draft' })
  }

  const handleSaveJournal = async () => {
    if (!editingJournal) return
    setSaving(true)
    const { error: err } = await saveJournal(editingJournal)
    setSaving(false)
    if (err) notify('err', err)
    else { setEditingJournal(null); notify('ok', 'Journal dispatch saved.') }
  }

  const handleSaveActivity = async () => {
    if (!editingActivity) return
    setSaving(true)
    const { error: err } = await saveActivity(editingActivity)
    setSaving(false)
    if (err) notify('err', err)
    else { setEditingActivity(null); notify('ok', 'Activity saved.') }
  }

  const handleSaveTimeline = async () => {
    if (!editingTimeline) return
    setSaving(true)
    const { error: err } = await saveTimelineEvent(editingTimeline)
    setSaving(false)
    if (err) notify('err', err)
    else { setEditingTimeline(null); notify('ok', 'Timeline milestone saved.') }
  }

  const handleSaveAlbum = async () => {
    if (!editingAlbum) return
    setSaving(true)
    const { error: err } = await saveAlbum(editingAlbum)
    setSaving(false)
    if (err) notify('err', err)
    else { setEditingAlbum(null); notify('ok', 'Gallery collection saved.') }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    let err: string | null = null
    if (deleteTarget.type === 'journal') ({ error: err } = await deleteJournal(deleteTarget.id, deleteTarget.title))
    if (deleteTarget.type === 'activities') ({ error: err } = await deleteActivity(deleteTarget.id, deleteTarget.title))
    if (deleteTarget.type === 'timeline') ({ error: err } = await deleteTimelineEvent(deleteTarget.id, deleteTarget.title))
    if (deleteTarget.type === 'albums') ({ error: err } = await deleteAlbum(deleteTarget.id, deleteTarget.title))
    setDeleting(false)
    setDeleteTarget(null)
    if (err) notify('err', err)
    else notify('ok', `Deleted "${deleteTarget.title}".`)
  }

  const statusBadgeVariant = (s: ContentStatus) =>
    s === 'published' ? 'published' : s === 'pending_review' ? 'pending' : 'draft'

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-[#111D20]">Content Manager</h1>
          <p className="text-xs text-[#526266] mt-0.5">
            Create, edit, review, publish, or archive journal entries, activities, timeline milestones, and gallery collections.
          </p>
        </div>
        <Button size="sm" onClick={openNew} className="gap-1.5">
          <Plus size={14} /> New {tab === 'journal' ? 'Dispatch' : tab === 'activities' ? 'Activity' : tab === 'timeline' ? 'Milestone' : 'Collection'}
        </Button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`p-3 border text-xs flex items-center gap-2 ${
            feedback.type === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'ok' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
          {feedback.msg}
        </div>
      )}

      {/* Module Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#DCE3E5] pb-3">
        {([
          { id: 'journal', label: `Journal (${journals.length})` },
          { id: 'activities', label: `Activities (${activities.length})` },
          { id: 'timeline', label: `Timeline (${timeline.length})` },
          { id: 'albums', label: `Gallery Collections (${albums.length})` },
        ] as { id: Tab; label: string }[]).map(t => (
          <button
            key={t.id}
            onClick={() => { setTab(t.id); setPage(1) }}
            className={`px-4 py-1.5 text-xs border transition-colors ${
              tab === t.id ? 'bg-[#006071] text-white border-[#006071]' : 'bg-white border-[#DCE3E5] text-[#526266] hover:border-[#006071]/40'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-1.5 flex-wrap">
          {STATUS_FILTERS.map(s => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1) }}
              className={`px-2.5 py-1 text-[11px] archive-index border transition-colors ${
                statusFilter === s ? 'bg-[#111D20] text-white border-[#111D20]' : 'bg-white border-[#DCE3E5] text-[#526266]'
              }`}
            >
              {s.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="relative min-w-60">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#526266]" />
          <input
            type="search"
            placeholder="Search content…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#DCE3E5] focus:outline-none focus:border-[#006071]"
          />
        </div>
      </div>

      {/* Data Table */}
      {error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm">{error}</div>
      ) : loading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4].map(n => <div key={n} className="h-14 bg-white border border-[#DCE3E5] animate-shimmer" />)}
        </div>
      ) : pagedItems.length === 0 ? (
        <div className="p-12 text-center bg-white border border-dashed border-[#DCE3E5] text-sm text-[#526266]">
          No {tab} items match your current filter.
        </div>
      ) : (
        <div className="border border-[#DCE3E5] bg-white divide-y divide-[#DCE3E5]">
          {tab === 'journal' && (pagedItems as JournalEntry[]).map(e => (
            <div key={e.id} className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{e.title}</p>
                <p className="text-xs text-[#526266]">{formatDate(e.entry_date)} · {categoryLabel(e.category)}{e.is_featured ? ' · Featured' : ''}</p>
              </div>
              <Badge variant={statusBadgeVariant(e.status)}>{e.status.replace('_', ' ')}</Badge>
              <div className="flex items-center gap-1">
                {e.status !== 'published' && (
                  <Button size="sm" variant="secondary" onClick={() => saveJournal({ ...e, status: 'published' }).then(() => notify('ok', 'Published!'))}>
                    Publish
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={() => setEditingJournal(e)} aria-label={`Edit ${e.title}`}>
                  <Edit2 size={13} />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setDeleteTarget({ type: 'journal', id: e.id, title: e.title })} aria-label={`Delete ${e.title}`}>
                  <Trash2 size={13} className="text-red-600" />
                </Button>
              </div>
            </div>
          ))}

          {tab === 'activities' && (pagedItems as Activity[]).map(a => (
            <div key={a.id} className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{a.title}</p>
                <p className="text-xs text-[#526266]">{formatDate(a.activity_date)} · {a.location || 'Location TBC'}</p>
              </div>
              <Badge variant={statusBadgeVariant(a.status)}>{a.status.replace('_', ' ')}</Badge>
              <div className="flex items-center gap-1">
                {a.status !== 'published' && (
                  <Button size="sm" variant="secondary" onClick={() => saveActivity({ ...a, status: 'published' }).then(() => notify('ok', 'Published!'))}>
                    Publish
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={() => setEditingActivity(a)} aria-label={`Edit ${a.title}`}>
                  <Edit2 size={13} />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setDeleteTarget({ type: 'activities', id: a.id, title: a.title })} aria-label={`Delete ${a.title}`}>
                  <Trash2 size={13} className="text-red-600" />
                </Button>
              </div>
            </div>
          ))}

          {tab === 'timeline' && (pagedItems as TimelineEvent[]).map(ev => (
            <div key={ev.id} className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{ev.title}</p>
                <p className="text-xs text-[#526266]">{formatDate(ev.event_date)} · {ev.phase_label}</p>
              </div>
              <Badge variant={statusBadgeVariant(ev.status)}>{ev.status.replace('_', ' ')}</Badge>
              <div className="flex items-center gap-1">
                <Button size="sm" variant="ghost" onClick={() => setEditingTimeline(ev)} aria-label={`Edit ${ev.title}`}>
                  <Edit2 size={13} />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setDeleteTarget({ type: 'timeline', id: ev.id, title: ev.title })} aria-label={`Delete ${ev.title}`}>
                  <Trash2 size={13} className="text-red-600" />
                </Button>
              </div>
            </div>
          ))}

          {tab === 'albums' && (pagedItems as Album[]).map(alb => (
            <div key={alb.id} className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{alb.title}</p>
                <p className="text-xs text-[#526266]">{formatDate(alb.album_date)} · {alb.category}</p>
              </div>
              <Badge variant={statusBadgeVariant(alb.status)}>{alb.status.replace('_', ' ')}</Badge>
              <div className="flex items-center gap-1">
                <Button size="sm" variant="ghost" onClick={() => setEditingAlbum(alb)} aria-label={`Edit ${alb.title}`}>
                  <Edit2 size={13} />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setDeleteTarget({ type: 'albums', id: alb.id, title: alb.title })} aria-label={`Delete ${alb.title}`}>
                  <Trash2 size={13} className="text-red-600" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[#526266]">
          <span>Page {page} of {totalPages} ({filteredList.length} items)</span>
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
            <Button size="sm" variant="ghost" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
          </div>
        </div>
      )}

      {/* ─── JOURNAL EDITOR MODAL ─────────────────────────────────────────────── */}
      {editingJournal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#DCE3E5] max-w-3xl w-full p-6 space-y-4 my-8 shadow-2xl">
            <h2 className="font-display text-2xl text-[#111D20]">{editingJournal.id ? 'Edit Journal Dispatch' : 'New Journal Dispatch'}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Title *</label>
                <input
                  value={editingJournal.title ?? ''}
                  onChange={e => setEditingJournal({ ...editingJournal, title: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE3E5]"
                />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Entry Date</label>
                <input
                  type="date"
                  value={(editingJournal.entry_date ?? '').slice(0, 10)}
                  onChange={e => setEditingJournal({ ...editingJournal, entry_date: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE3E5]"
                />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Category</label>
                <select
                  value={editingJournal.category ?? 'kifaah_notes'}
                  onChange={e => setEditingJournal({ ...editingJournal, category: e.target.value as JournalCategory })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white"
                >
                  {JOURNAL_CATS.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Workflow Status</label>
                <select
                  value={editingJournal.status ?? 'draft'}
                  onChange={e => setEditingJournal({ ...editingJournal, status: e.target.value as ContentStatus })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white"
                >
                  <option value="draft">Draft</option>
                  <option value="pending_review">Pending Review</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Cover Image Asset</label>
                <select
                  value={editingJournal.cover_media_id ?? ''}
                  onChange={e => setEditingJournal({ ...editingJournal, cover_media_id: e.target.value || null })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white"
                >
                  <option value="">None</option>
                  {mediaAssets.map(m => <option key={m.id} value={m.id}>{m.file_name} — {m.alt_text}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Excerpt / Pull Quote</label>
                <input
                  value={editingJournal.excerpt ?? ''}
                  onChange={e => setEditingJournal({ ...editingJournal, excerpt: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#DCE3E5]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs archive-index text-[#526266] mb-1">Article Body</label>
              <RichContentEditor
                value={editingJournal.body_markdown ?? ''}
                onChange={body_markdown => setEditingJournal({ ...editingJournal, body_markdown })}
                saveStatus={saving ? 'saving' : 'idle'}
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-[#111D20]">
              <input
                type="checkbox"
                checked={Boolean(editingJournal.is_featured)}
                onChange={e => setEditingJournal({ ...editingJournal, is_featured: e.target.checked })}
              />
              Feature this dispatch on Homepage &amp; Journal lead
            </label>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3E5]">
              <Button variant="ghost" size="sm" onClick={() => setEditingJournal(null)}>Cancel</Button>
              <Button size="sm" onClick={handleSaveJournal} disabled={saving}>{saving ? 'Saving…' : 'Save Dispatch'}</Button>
            </div>
          </div>
        </div>
      )}

      {/* ─── ACTIVITY EDITOR MODAL ────────────────────────────────────────────── */}
      {editingActivity && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#DCE3E5] max-w-3xl w-full p-6 space-y-4 my-8 shadow-2xl">
            <h2 className="font-display text-2xl text-[#111D20]">{editingActivity.id ? 'Edit Activity' : 'New Activity'}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Title *</label>
                <input value={editingActivity.title ?? ''} onChange={e => setEditingActivity({ ...editingActivity, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Location</label>
                <input value={editingActivity.location ?? ''} onChange={e => setEditingActivity({ ...editingActivity, location: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Date</label>
                <input type="date" value={(editingActivity.activity_date ?? '').slice(0, 10)} onChange={e => setEditingActivity({ ...editingActivity, activity_date: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Status</label>
                <select value={editingActivity.status ?? 'draft'} onChange={e => setEditingActivity({ ...editingActivity, status: e.target.value as ContentStatus })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white">
                  <option value="draft">Draft</option>
                  <option value="pending_review">Pending Review</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Cover Image Asset</label>
                <select value={editingActivity.cover_media_id ?? ''} onChange={e => setEditingActivity({ ...editingActivity, cover_media_id: e.target.value || null })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white">
                  <option value="">None</option>
                  {mediaAssets.map(m => <option key={m.id} value={m.id}>{m.file_name} — {m.alt_text}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Summary</label>
                <input value={editingActivity.summary ?? ''} onChange={e => setEditingActivity({ ...editingActivity, summary: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
            </div>
            <RichContentEditor value={editingActivity.body_markdown ?? ''} onChange={body_markdown => setEditingActivity({ ...editingActivity, body_markdown })} />
            <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3E5]">
              <Button variant="ghost" size="sm" onClick={() => setEditingActivity(null)}>Cancel</Button>
              <Button size="sm" onClick={handleSaveActivity} disabled={saving}>{saving ? 'Saving…' : 'Save Activity'}</Button>
            </div>
          </div>
        </div>
      )}

      {/* ─── TIMELINE EDITOR MODAL ────────────────────────────────────────────── */}
      {editingTimeline && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#DCE3E5] max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <h2 className="font-display text-2xl text-[#111D20]">{editingTimeline.id ? 'Edit Milestone' : 'New Milestone'}</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Title *</label>
                <input value={editingTimeline.title ?? ''} onChange={e => setEditingTimeline({ ...editingTimeline, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs archive-index text-[#526266] mb-1">Date</label>
                  <input type="date" value={(editingTimeline.event_date ?? '').slice(0, 10)} onChange={e => setEditingTimeline({ ...editingTimeline, event_date: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
                </div>
                <div>
                  <label className="block text-xs archive-index text-[#526266] mb-1">Status</label>
                  <select value={editingTimeline.status ?? 'draft'} onChange={e => setEditingTimeline({ ...editingTimeline, status: e.target.value as ContentStatus })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Phase Label</label>
                <input value={editingTimeline.phase_label ?? ''} onChange={e => setEditingTimeline({ ...editingTimeline, phase_label: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Description</label>
                <textarea rows={3} value={editingTimeline.description ?? ''} onChange={e => setEditingTimeline({ ...editingTimeline, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3E5]">
              <Button variant="ghost" size="sm" onClick={() => setEditingTimeline(null)}>Cancel</Button>
              <Button size="sm" onClick={handleSaveTimeline} disabled={saving}>{saving ? 'Saving…' : 'Save Milestone'}</Button>
            </div>
          </div>
        </div>
      )}

      {/* ─── ALBUM EDITOR MODAL ───────────────────────────────────────────────── */}
      {editingAlbum && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#DCE3E5] max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <h2 className="font-display text-2xl text-[#111D20]">{editingAlbum.id ? 'Edit Gallery Collection' : 'New Gallery Collection'}</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Title *</label>
                <input value={editingAlbum.title ?? ''} onChange={e => setEditingAlbum({ ...editingAlbum, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs archive-index text-[#526266] mb-1">Date</label>
                  <input type="date" value={(editingAlbum.album_date ?? '').slice(0, 10)} onChange={e => setEditingAlbum({ ...editingAlbum, album_date: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
                </div>
                <div>
                  <label className="block text-xs archive-index text-[#526266] mb-1">Category</label>
                  <input value={editingAlbum.category ?? 'formal'} onChange={e => setEditingAlbum({ ...editingAlbum, category: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
                </div>
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Status</label>
                <select value={editingAlbum.status ?? 'draft'} onChange={e => setEditingAlbum({ ...editingAlbum, status: e.target.value as ContentStatus })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Cover Image Asset</label>
                <select value={editingAlbum.cover_media_id ?? ''} onChange={e => setEditingAlbum({ ...editingAlbum, cover_media_id: e.target.value || null })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white">
                  <option value="">None</option>
                  {mediaAssets.map(m => <option key={m.id} value={m.id}>{m.file_name} — {m.alt_text}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Description</label>
                <textarea rows={3} value={editingAlbum.description ?? ''} onChange={e => setEditingAlbum({ ...editingAlbum, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3E5]">
              <Button variant="ghost" size="sm" onClick={() => setEditingAlbum(null)}>Cancel</Button>
              <Button size="sm" onClick={handleSaveAlbum} disabled={saving}>{saving ? 'Saving…' : 'Save Collection'}</Button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Content Item"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title}"? This action is logged in the audit trail.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
