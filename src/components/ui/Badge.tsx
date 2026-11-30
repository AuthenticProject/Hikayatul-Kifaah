import { cn } from '../../lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'teal' | 'orange' | 'cyan' | 'neutral' | 'draft' | 'published' | 'pending'
  className?: string
}

const variants: Record<string, string> = {
  teal:      'bg-[#006071]/10 text-[#006071] border-[#006071]/20',
  orange:    'bg-[#F78C28]/10 text-[#D9681E] border-[#F78C28]/20',
  cyan:      'bg-[#10DFE6]/10 text-[#006071] border-[#10DFE6]/30',
  neutral:   'bg-[#DCE3E5] text-[#526266] border-transparent',
  draft:     'bg-amber-50 text-amber-700 border-amber-200',
  published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  pending:   'bg-blue-50 text-blue-700 border-blue-200',
}

export function Badge({ children, variant = 'neutral', className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 text-[10px] font-medium tracking-widest uppercase border rounded-sm',
      variants[variant], className
    )}>
      {children}
    </span>
  )
}
