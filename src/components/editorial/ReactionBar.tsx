import { useState } from 'react'
import { Heart, HandHeart, Sparkles } from 'lucide-react'
import type { ReactionType, ReactionCounts } from '../../types/database'
import { cn } from '../../lib/utils'

interface Props {
  counts: ReactionCounts
  myReactions: ReactionType[]
  onReact: (type: ReactionType) => void
  onUnreact: (type: ReactionType) => void
  disabled?: boolean
}

const REACTIONS: { type: ReactionType; Icon: React.ElementType; label: string; active: string }[] = [
  { type: 'like',      Icon: Heart,      label: 'Like',      active: 'text-red-500 border-red-200 bg-red-50' },
  { type: 'support',   Icon: HandHeart,  label: 'Support',   active: 'text-[#F78C28] border-[#F78C28]/30 bg-orange-50' },
  { type: 'inspiring', Icon: Sparkles,   label: 'Inspiring', active: 'text-[#006071] border-[#006071]/30 bg-teal-50' },
]

export function ReactionBar({ counts, myReactions, onReact, onUnreact, disabled }: Props) {
  const [localCounts, setLocalCounts] = useState({ ...counts })
  const [localMine, setLocalMine] = useState<ReactionType[]>([...myReactions])

  const toggle = (type: ReactionType) => {
    if (disabled) return
    const had = localMine.includes(type)
    setLocalMine(prev => had ? prev.filter(r => r !== type) : [...prev, type])
    setLocalCounts(prev => ({ ...prev, [type]: prev[type] + (had ? -1 : 1) }))
    if (had) {
      onUnreact(type)
    } else {
      onReact(type)
    }
  }

  return (
    <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Reactions">
      {REACTIONS.map(({ type, Icon, label, active }) => {
        const isActive = localMine.includes(type)
        return (
          <button
            key={type}
            onClick={() => toggle(type)}
            disabled={disabled}
            aria-pressed={isActive}
            aria-label={`${label}: ${localCounts[type]}`}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1 text-xs border rounded-full transition-all',
              isActive ? active : 'text-[#526266] border-[#DCE3E5] hover:border-[#006071]/20',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <Icon size={13} className={isActive ? '' : ''} />
            <span>{localCounts[type]}</span>
          </button>
        )
      })}
    </div>
  )
}
