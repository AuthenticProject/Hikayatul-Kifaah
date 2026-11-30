import { cn } from '../../lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

const variants: Record<string, string> = {
  primary:   'bg-[#006071] text-white hover:bg-[#004652] focus-visible:ring-[#006071]',
  secondary: 'bg-transparent border border-[#006071] text-[#006071] hover:bg-[#006071]/5',
  ghost:     'bg-transparent text-[#526266] hover:bg-[#DCE3E5] hover:text-[#111D20]',
  danger:    'bg-red-600 text-white hover:bg-red-700',
}

const sizes: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium rounded-sm transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
        'disabled:pointer-events-none disabled:opacity-50',
        variants[variant], sizes[size], className
      )}
      {...props}
    >
      {children}
    </button>
  )
)
Button.displayName = 'Button'
