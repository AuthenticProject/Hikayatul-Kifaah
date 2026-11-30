import { Button } from '../ui/Button'
import { AlertTriangle, X } from 'lucide-react'

interface Props {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  danger?: boolean
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  danger = true,
  loading = false,
  onConfirm,
  onCancel,
}: Props) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={onCancel}
    >
      <div
        className="bg-white border border-[#DCE3E5] max-w-md w-full p-6 space-y-5 shadow-2xl relative"
        onClick={e => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onCancel}
          className="absolute top-4 right-4 text-[#526266] hover:text-[#111D20]"
          aria-label="Close confirmation dialog"
        >
          <X size={18} />
        </button>

        <div className="flex items-start gap-3">
          {danger && <AlertTriangle size={20} className="text-red-600 shrink-0 mt-0.5" />}
          <div className="space-y-1">
            <h3 id="confirm-dialog-title" className="font-display text-2xl text-[#111D20]">
              {title}
            </h3>
            <p className="text-sm text-[#526266] leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-[#DCE3E5]">
          <Button variant="ghost" size="sm" onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant={danger ? 'danger' : 'primary'}
            size="sm"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Processing…' : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
