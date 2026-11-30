import { useMemo, useState } from 'react'
import { useCmsData, isMediaReferenced } from '../../lib/cmsStore'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../../components/ui/Button'
import { ConfirmDialog } from '../../components/admin/ConfirmDialog'
import { UploadDropzone, type UploadFile } from '../../components/editorial/UploadDropzone'
import type { MediaAsset } from '../../types/database'
import { Search, Trash2, Edit2, CheckCircle2, AlertCircle, Lock } from 'lucide-react'

export default function AdminMedia() {
  const { settings } = useAuth()
  const {
    mediaAssets, journals, activities, albums, members, loading,
    uploadMediaAsset, updateMediaAsset, deleteMediaAsset,
  } = useCmsData()

  const [files, setFiles] = useState<UploadFile[]>([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | 'image' | 'video'>('all')
  const [editingAsset, setEditingAsset] = useState<MediaAsset | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<MediaAsset | null>(null)
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null)

  const notify = (type: 'ok' | 'err', msg: string) => {
    setFeedback({ type, msg })
    setTimeout(() => setFeedback(null), 4000)
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return mediaAssets.filter(m => {
      const matchType = typeFilter === 'all' || m.media_type === typeFilter
      const matchQ = !q || m.file_name.toLowerCase().includes(q) || m.alt_text.toLowerCase().includes(q) || m.caption.toLowerCase().includes(q)
      return matchType && matchQ
    })
  }, [mediaAssets, typeFilter, search])

  const handleUploadAll = async () => {
    if (files.length === 0) return
    setUploading(true)
    setUploadProgress(0)
    let okCount = 0
    for (let i = 0; i < files.length; i++) {
      const f = files[i]
      const { error } = await uploadMediaAsset(f.file, { alt_text: f.file.name })
      if (error) notify('err', error)
      else okCount++
      setUploadProgress(Math.round(((i + 1) / files.length) * 100))
    }
    setUploading(false)
    if (okCount > 0) {
      setFiles([])
      notify('ok', `Uploaded ${okCount} media asset${okCount > 1 ? 's' : ''}.`)
    }
  }

  const handleSaveMeta = async () => {
    if (!editingAsset) return
    const { error } = await updateMediaAsset(editingAsset.id, {
      alt_text: editingAsset.alt_text,
      caption: editingAsset.caption,
      is_published: editingAsset.is_published,
    })
    if (error) notify('err', error)
    else { setEditingAsset(null); notify('ok', 'Media metadata updated.') }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    const { error } = await deleteMediaAsset(deleteTarget.id, deleteTarget.file_name)
    setDeleteTarget(null)
    if (error) notify('err', error)
    else notify('ok', `Deleted "${deleteTarget.file_name}".`)
  }

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-[#111D20]">Media Library</h1>
          <p className="text-xs text-[#526266] mt-0.5">
            Upload images &amp; videos (max 10 MB), edit metadata, and safely manage archival assets.
          </p>
        </div>
        <span className="archive-index text-[#526266]">{mediaAssets.length} Assets</span>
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

      {/* Upload Dropzone */}
      <section className="bg-white border border-[#DCE3E5] p-6 space-y-4">
        <h2 className="text-xs archive-index text-[#006071] font-semibold">UPLOAD NEW MEDIA</h2>
        <UploadDropzone
          files={files}
          onChange={setFiles}
          onRemove={id => setFiles(prev => prev.filter(f => f.id !== id))}
        />
        {uploading && (
          <div className="h-1.5 bg-[#DCE3E5] overflow-hidden">
            <div className="h-full bg-[#006071] transition-all" style={{ width: `${uploadProgress}%` }} />
          </div>
        )}
        {files.length > 0 && (
          <Button onClick={handleUploadAll} disabled={uploading}>
            {uploading ? `Uploading (${uploadProgress}%)…` : `Upload ${files.length} file${files.length !== 1 ? 's' : ''}`}
          </Button>
        )}
      </section>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex gap-2">
          {(['all', 'image', 'video'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 text-xs archive-index border capitalize ${
                typeFilter === t ? 'bg-[#006071] text-white border-[#006071]' : 'bg-white border-[#DCE3E5] text-[#526266]'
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
            placeholder="Search filename, alt text, caption…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#DCE3E5] focus:outline-none focus:border-[#006071]"
          />
        </div>
      </div>

      {/* Asset Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(n => <div key={n} className="h-56 bg-white border border-[#DCE3E5] animate-shimmer" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center bg-white border border-dashed border-[#DCE3E5] text-sm text-[#526266]">
          No media assets match your filter.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map(m => {
            const ref = isMediaReferenced(m.id, { journals, activities, albums, members }, settings?.hero_image_media_id)
            return (
              <div key={m.id} className="bg-white border border-[#DCE3E5] flex flex-col justify-between overflow-hidden">
                <div className="aspect-[4/3] bg-[#042A33] relative overflow-hidden">
                  {m.signed_url && m.media_type === 'image' ? (
                    <img src={m.signed_url} alt={m.alt_text} className="w-full h-full object-cover" loading="lazy" />
                  ) : m.signed_url ? (
                    <video src={m.signed_url} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40 text-xs">No preview</div>
                  )}
                  {ref && (
                    <span className="absolute top-2 left-2 bg-[#042A33]/85 text-[#10DFE6] text-[9px] archive-index px-2 py-0.5 inline-flex items-center gap-1" title={`Referenced by ${ref}`}>
                      <Lock size={9} /> In Use
                    </span>
                  )}
                </div>

                <div className="p-3 space-y-2">
                  <p className="text-xs font-medium text-[#111D20] truncate">{m.file_name}</p>
                  <p className="text-[11px] text-[#526266] line-clamp-1">{m.alt_text || 'No alt text'}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-[#DCE3E5]">
                    <span className="text-[10px] font-mono text-[#526266] uppercase">{m.bucket_name}</span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setEditingAsset(m)}
                        className="p-1 text-[#526266] hover:text-[#006071]"
                        aria-label={`Edit ${m.file_name}`}
                      >
                        <Edit2 size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(m)}
                        className="p-1 text-[#526266] hover:text-red-600"
                        aria-label={`Delete ${m.file_name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Edit Metadata Modal */}
      {editingAsset && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-white border border-[#DCE3E5] max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h2 className="font-display text-2xl text-[#111D20]">Edit Media Metadata</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Alt Text (Accessibility)</label>
                <input value={editingAsset.alt_text} onChange={e => setEditingAsset({ ...editingAsset, alt_text: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
              <div>
                <label className="block text-xs archive-index text-[#526266] mb-1">Caption</label>
                <textarea rows={2} value={editingAsset.caption} onChange={e => setEditingAsset({ ...editingAsset, caption: e.target.value })} className="w-full px-3 py-2 text-sm border border-[#DCE3E5]" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#DCE3E5]">
              <Button variant="ghost" size="sm" onClick={() => setEditingAsset(null)}>Cancel</Button>
              <Button size="sm" onClick={handleSaveMeta}>Save Metadata</Button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        message={`Delete "${deleteTarget?.file_name}"? Referenced assets cannot be deleted to preserve published content integrity.`}
        confirmLabel="Delete Asset"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
