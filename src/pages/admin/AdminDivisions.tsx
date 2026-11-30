import { useState } from 'react'
import { useCmsData } from '../../lib/cmsStore'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { Button } from '../../components/ui/Button'
import type { Division } from '../../types/database'
import { Plus, Edit2, Trash2, CheckCircle2, AlertCircle } from 'lucide-react'

export default function AdminDivisions() {
  const { divisions, loading, saveDivision, deleteDivision } = useCmsData()
  const [editing, setEditing] = useState<Partial<Division> | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Division | null>(null)
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null)

  const notify = (type: 'ok' | 'err', msg: string) => {
    setFeedback({ type, msg })
    setTimeout(() => setFeedback(null), 4000)
  }

  const handleSave = async () => {
    if (!editing) return
    setSaving(true)
    const { error } = await saveDivision(editing)
    setSaving(false)
    if (error) notify('err', error)
    else { setEditing(null); notify('ok', 'Division saved.') }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    const { error } = await deleteDivision(deleteTarget.id, deleteTarget.name)
    setDeleteTarget(null)
    if (error) notify('err', error)
    else notify('ok', `Deleted "${deleteTarget.name}".`)
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-[#111D20]">Organizational Divisions</h1>
          <p className="text-xs text-[#526266] mt-0.5">Configure committee divisions, Arabic titles, and display ordering.</p>
        </div>
        <Button size="sm" onClick={() => setEditing({ name: '', arabic_name: '', description: '', sort_order: divisions.length + 1 })} className="gap-1.5">
          <Plus size={14} /> Add Division
        </Button>
      </div>

      {feedback && (
        <div role="status" className={`p-3 border text-xs flex items-center gap-2 ${feedback.type === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
          {feedback.type === 'ok' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
          {feedback.msg}
        </div>
      )}

      {loading ? (
        <div className="space-y-2">{[1, 2, 3].map(n => <div key={n} className="h-16 bg-white border border-[#DCE3E5] animate-shimmer" />)}</div>
      ) : (
        <div className="border border-[#DCE3E5] bg-white divide-y divide-[#DCE3E5]">
          {divisions.map(d => (
            <div key={d.id} className="flex items-center gap-4 px-4 py-3 text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#111D20]">{d.name}</p>
                {d.arabic_name && <p className="font-arabic text-[#526266] text-sm">{d.arabic_name}</p>}
                <p className="text-xs text-[#526266] mt-0.5">{d.description}</p>
              </div>
              <span className="text-xs text-[#526266] tabular-nums">Order: {d.sort_order}</span>
              <div className="flex gap-1">
                <Button size="sm" variant="ghost" onClick={() => setEditing(d)} aria-label={`Edit ${d.name}`}><Edit2 size={13} /></Button>
                <Button size="sm" variant="ghost" onClick={() => setDeleteTarget(d)} aria-label={`Delete ${d.name}`}><Trash2 size={13} className="text-red-600" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#DCE3E5] max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h2 className="font-display text-2xl text-[#111D20]">{editing.id ? 'Edit Division' : 'New Division'}</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Name *</label>
                <input value={editing.name ?? ''} onChange={e => setEditing({ ...editing, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Arabic Name</label>
                <input value={editing.arabic_name ?? ''} onChange={e => setEditing({ ...editing, arabic_name: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5] text-right" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Sort Order</label>
                <input type="number" value={editing.sort_order ?? 1} onChange={e => setEditing({ ...editing, sort_order: Number(e.target.value) })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Description</label>
                <textarea rows={2} value={editing.description ?? ''} onChange={e => setEditing({ ...editing, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3E5]">
              <Button variant="ghost" size="sm" onClick={() => setEditing(null)}>Cancel</Button>
              <Button size="sm" onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save Division'}</Button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Division"
        message={`Delete "${deleteTarget?.name}"?`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
