import { cn } from '../lib/cn'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: 'h-11 w-11 text-sm',
  md: 'h-14 w-14 text-base',
  lg: 'h-24 w-24 text-2xl',
}

const radiusMap = {
  sm: 'rounded-full',
  md: 'rounded-2xl',
  lg: 'rounded-3xl',
}

/** Initials avatar on a warm gradient — stands in for the photo used in the design. */
export function Avatar({ name, size = 'sm', className }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center font-semibold text-white shadow-sm',
        'bg-gradient-to-br from-amber-300 via-orange-300 to-rose-300',
        sizeMap[size],
        radiusMap[size],
        className,
      )}
      aria-hidden
    >
      <span className="text-navy-deep/80">{initials}</span>
    </div>
  )
}
