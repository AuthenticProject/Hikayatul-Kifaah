import { Button } from '../../components/ui/Button'
import { UploadDropzone, type UploadFile } from '../../components/editorial/UploadDropzone'
import { useState } from 'react'

export default function AdminMedia() {
  const [files, setFiles] = useState<UploadFile[]>([])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-[#111D20]">Media Library</h1>
      </div>

      <section>
        <h2 className="text-sm font-medium text-[#526266] mb-3 uppercase tracking-wide">Upload Media</h2>
        <UploadDropzone
          files={files}
          onChange={setFiles}
          onRemove={id => setFiles(prev => prev.filter(f => f.id !== id))}
        />
        {files.length > 0 && (
          <Button className="mt-3" disabled>Upload {files.length} file{files.length !== 1 ? 's' : ''}</Button>
        )}
      </section>

      <div className="bg-[#DCE3E5]/30 rounded-sm border border-[#DCE3E5] p-12 text-center text-[#526266]/60 italic text-sm">
        [DEMO] The media library grid with filtering, signed URL previews, metadata editing, and bucket management will appear here when Supabase is connected.
      </div>
    </div>
  )
}
