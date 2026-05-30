import { cn } from '../lib/cn'

/** The "N7" wordmark — bold, optionally with the cyan→blue gradient. */
export function Wordmark({
  className,
  gradient = false,
}: {
  className?: string
  gradient?: boolean
}) {
  return (
    <span
      className={cn(
        'font-display font-bold leading-none tracking-tight',
        gradient
          ? 'bg-gradient-to-br from-electric-cyan to-electric-glow bg-clip-text text-transparent'
          : 'text-white',
        className,
      )}
    >
      N7
    </span>
  )
}

/** The N7 four-pointed "X" star mark (concave star rotated to an X). */
export function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 4 Q57 43 96 50 Q57 57 50 96 Q43 57 4 50 Q43 43 50 4 Z"
        transform="rotate(45 50 50)"
        fill="currentColor"
      />
    </svg>
  )
}

/** Repeating XMark pattern used as the placeholder imagery in cards. */
export function XPattern({ className }: { className?: string }) {
  return (
    <div className={cn('grid grid-cols-2 gap-4 p-8', className)}>
      {Array.from({ length: 4 }).map((_, i) => (
        <XMark key={i} className="h-full w-full text-electric-bright" />
      ))}
    </div>
  )
}
