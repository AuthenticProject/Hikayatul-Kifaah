interface MarqueeProps {
  items: string[]
  speed?: number          // seconds for one full pass
  direction?: 'left' | 'right'
  className?: string
  itemClassName?: string
  separator?: string
}

/**
 * Marquee — horizontally scrolling ticker strip.
 * Respects prefers-reduced-motion (renders static when motion is reduced).
 */
export function Marquee({
  items,
  speed = 30,
  direction = 'left',
  className = '',
  itemClassName = '',
  separator = '·',
}: MarqueeProps) {
  // Duplicate items for seamless loop
  const doubled = [...items, ...items]

  return (
    <div
      className={`overflow-hidden whitespace-nowrap select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className={`marquee-track ${direction === 'right' ? 'reverse' : ''}`}
        style={{ '--marquee-duration': `${speed}s` } as React.CSSProperties}
      >
        {doubled.map((item, i) => (
          <span key={i} className={`inline-flex items-center gap-4 ${itemClassName}`}>
            <span>{item}</span>
            <span className="opacity-40 mx-1">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
