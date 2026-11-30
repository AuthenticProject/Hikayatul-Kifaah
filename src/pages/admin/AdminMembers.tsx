import { useMemo, useState } from 'react'
import { useCmsData } from '../../lib/cmsStore'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import type { Member } from '../../types/database'
import { Plus, Search, Edit2, Trash2, CheckCircle2, AlertCircle } from 'lucide-react'

export default function AdminMembers() {
  const { members, divisions, mediaAssets, loading, saveMember, deleteMember } = useCmsData()
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState<(Partial<Member> & { division_ids?: string[] }) | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Member | null>(null)
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null)

  const notify = (type: 'ok' | 'err', msg: string) => {
    setFeedback({ type, msg })
    setTimeout(() => setFeedback(null), 4000)
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return members.filter(m => !q || m.full_name.toLowerCase().includes(q) || m.role_title.toLowerCase().includes(q))
  }, [members, search])

  const openEdit = (m: Member) => {
    setEditing({ ...m, division_ids: m.divisions?.map(d => d.id) ?? [] })
  }

  const handleSave = async () => {
    if (!editing) return
    setSaving(true)
    const { error } = await saveMember(editing)
    setSaving(false)
    if (error) notify('err', error)
    else { setEditing(null); notify('ok', 'Member profile saved.') }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    const { error } = await deleteMember(deleteTarget.id, deleteTarget.full_name)
    setDeleteTarget(null)
    if (error) notify('err', error)
    else notify('ok', `Removed "${deleteTarget.full_name}".`)
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-[#111D20]">Committee Members</h1>
          <p className="text-xs text-[#526266] mt-0.5">Manage profiles, organizational hierarchy, portraits, and division assignments.</p>
        </div>
        <Button size="sm" onClick={() => setEditing({ full_name: '', role_title: '', arabic_name: '', bio: '', quote: '', is_featured: false, is_active: true, division_ids: [] })} className="gap-1.5">
          <Plus size={14} /> Add Member
        </Button>
      </div>

      {feedback && (
        <div role="status" className={`p-3 border text-xs flex items-center gap-2 ${feedback.type === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
          {feedback.type === 'ok' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
          {feedback.msg}
        </div>
      )}

      <div className="relative max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#526266]" />
        <input
          type="search"
          placeholder="Search members or roles…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#DCE3E5] focus:outline-none focus:border-[#006071]"
        />
      </div>

      {loading ? (
        <div className="space-y-2">{[1, 2, 3].map(n => <div key={n} className="h-14 bg-white border border-[#DCE3E5] animate-shimmer" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="p-10 text-center bg-white border border-dashed border-[#DCE3E5] text-sm text-[#526266]">No members found.</div>
      ) : (
        <div className="border border-[#DCE3E5] bg-white divide-y divide-[#DCE3E5]">
          {filtered.map(m => (
            <div key={m.id} className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm">
              {m.portrait_media?.signed_url ? (
                <img src={m.portrait_media.signed_url} alt={m.full_name} className="w-9 h-9 object-cover object-top border border-[#DCE3E5] shrink-0" />
              ) : (
                <div className="w-9 h-9 bg-[#006071] flex items-center justify-center text-white text-xs font-semibold shrink-0">
                  {m.full_name.replace('[DEMO] ', '')[0]}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20] truncate">{m.full_name}</p>
                <p className="text-xs text-[#526266]">{m.role_title} · {m.divisions?.map(d => d.name).join(', ') || 'Unassigned'}</p>
              </div>
              {m.is_featured && <Badge variant="orange">Executive / Featured</Badge>}
              <Badge variant={m.is_active ? 'published' : 'neutral'}>{m.is_active ? 'Active' : 'Inactive'}</Badge>
              <div className="flex gap-1">
                <Button size="sm" variant="ghost" onClick={() => openEdit(m)} aria-label={`Edit ${m.full_name}`}><Edit2 size={13} /></Button>
                <Button size="sm" variant="ghost" onClick={() => setDeleteTarget(m)} aria-label={`Delete ${m.full_name}`}><Trash2 size={13} className="text-red-600" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#DCE3E5] max-w-xl w-full p-6 space-y-4 my-8 shadow-2xl">
            <h2 className="font-display text-2xl text-[#111D20]">{editing.id ? 'Edit Member' : 'Add Member'}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Full Name *</label>
                <input value={editing.full_name ?? ''} onChange={e => setEditing({ ...editing, full_name: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Arabic Name</label>
                <input value={editing.arabic_name ?? ''} onChange={e => setEditing({ ...editing, arabic_name: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5] text-right" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Role / Position *</label>
                <input value={editing.role_title ?? ''} onChange={e => setEditing({ ...editing, role_title: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Portrait Asset</label>
                <select value={editing.portrait_media_id ?? ''} onChange={e => setEditing({ ...editing, portrait_media_id: e.target.value || null })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5] bg-white">
                  <option value="">Default Initial</option>
                  {mediaAssets.map(m => <option key={m.id} value={m.id}>{m.file_name} — {m.alt_text}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Divisions</label>
                <div className="flex flex-wrap gap-2">
                  {divisions.map(d => {
                    const checked = editing.division_ids?.includes(d.id) ?? false
                    return (
                      <label key={d.id} className="inline-flex items-center gap-1.5 text-xs border border-[#DCE3E5] px-2.5 py-1 bg-[#F8F8F8]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={e => {
                            const cur = editing.division_ids ?? []
                            setEditing({
                              ...editing,
                              division_ids: e.target.checked ? [...cur, d.id] : cur.filter(x => x !== d.id),
                            })
                          }}
                        />
                        {d.name}
                      </label>
                    )
                  })}
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Quote</label>
                <input value={editing.quote ?? ''} onChange={e => setEditing({ ...editing, quote: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs archive-index text-[#526266] mb-1">Biography</label>
                <textarea rows={3} value={editing.bio ?? ''} onChange={e => setEditing({ ...editing, bio: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={Boolean(editing.is_featured)} onChange={e => setEditing({ ...editing, is_featured: e.target.checked })} />
                Executive / Featured
              </label>
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={editing.is_active ?? true} onChange={e => setEditing({ ...editing, is_active: e.target.checked })} />
                Active Member
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3E5]">
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}>Cancel</Button>
              <Button size="sm" onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save Member'}</Button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Remove Committee Member"
        message={`Remove "${deleteTarget?.full_name}" from the directory?`}
        confirmLabel="Remove"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
