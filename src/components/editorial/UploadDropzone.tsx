import { useRef, useState } from 'react'
import { Upload, X, CheckCircle } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface UploadFile {
  file: File
  id: string
  progress: number
  status: 'pending' | 'uploading' | 'done' | 'error'
  error?: string
  path?: string
}

interface Props {
  accept?: string
  maxSizeMB?: number
  multiple?: boolean
  files: UploadFile[]
  onChange: (files: UploadFile[]) => void
  onRemove: (id: string) => void
  disabled?: boolean
}

export function UploadDropzone({ accept = 'image/*,video/*', maxSizeMB = 100, multiple = true, files, onChange, onRemove, disabled }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const addFiles = (raw: FileList | null) => {
    if (!raw || disabled) return
    const newFiles: UploadFile[] = Array.from(raw)
      .filter(f => f.size <= maxSizeMB * 1024 * 1024)
      .map(f => ({
        file: f,
        id: crypto.randomUUID(),
        progress: 0,
        status: 'pending' as const,
      }))
    onChange([...files, ...newFiles])
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files) }}
        className={cn(
          'w-full border-2 border-dashed rounded-sm p-8 text-center transition-colors',
          dragging ? 'border-[#006071] bg-[#006071]/5' : 'border-[#DCE3E5] hover:border-[#006071]/40',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
        aria-label="Upload files. Click or drag and drop."
      >
        <Upload size={24} className="mx-auto text-[#526266] mb-2" />
        <p className="text-sm text-[#526266]">Click or drag & drop files here</p>
        <p className="text-xs text-[#526266]/60 mt-1">Max {maxSizeMB}MB per file</p>
      </button>
      <input
        ref={inputRef}
        type="file"
        className="sr-only"
        accept={accept}
        multiple={multiple}
        onChange={e => addFiles(e.target.files)}
        disabled={disabled}
      />

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map(f => (
            <li key={f.id} className="flex items-center gap-3 text-sm border border-[#DCE3E5] rounded-sm px-3 py-2">
              {f.status === 'done' ? (
                <CheckCircle size={14} className="text-emerald-600 shrink-0" />
              ) : f.status === 'error' ? (
                <X size={14} className="text-red-500 shrink-0" />
              ) : (
                <div className="w-3.5 h-3.5 border border-[#006071] border-t-transparent rounded-full animate-spin shrink-0" />
              )}
              <span className="flex-1 truncate text-[#111D20]">{f.file.name}</span>
              {f.status === 'uploading' && (
                <div className="w-20 h-1 bg-[#DCE3E5] rounded-full overflow-hidden">
                  <div className="h-full bg-[#006071] transition-all" style={{ width: `${f.progress}%` }} />
                </div>
              )}
              {f.error && <span className="text-red-500 text-xs">{f.error}</span>}
              <button
                type="button"
                onClick={() => onRemove(f.id)}
                aria-label={`Remove ${f.file.name}`}
                className="text-[#526266] hover:text-red-600 transition-colors"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
