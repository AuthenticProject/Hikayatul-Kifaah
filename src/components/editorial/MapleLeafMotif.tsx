import { cn } from '../../lib/utils'

interface Props {
  variant?: 'single' | 'falling'
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  floating?: boolean
  opacity?: number
}

const SIZES = {
  xs: 'w-4 h-4',
  sm: 'w-6 h-6',
  md: 'w-10 h-10',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
}

export function MapleLeafMotif({
  variant = 'single',
  className,
  size = 'md',
  floating = false,
  opacity = 0.85,
}: Props) {
  const src = variant === 'single'
    ? '/branding/leaves/maple-single.png'
    : '/branding/leaves/maple-falling.png'

  return (
    <img
      src={src}
      alt="Maple leaf motif"
      aria-hidden="true"
      style={{ opacity }}
      className={cn(
        'select-none pointer-events-none object-contain inline-block',
        SIZES[size],
        floating && 'animate-subtle-leaf',
        className,
      )}
    />
  )
}
