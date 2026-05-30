/**
 * Thin line-icons approximating the abstract marks beside each solution.
 * All share a 0 0 48 48 viewBox and stroke="currentColor".
 */
type IconProps = { className?: string }

const base = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

/** 6-petal asterisk flower — Core Banking. */
export function IconFlower({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      {[0, 60, 120].map((deg) => (
        <ellipse key={deg} cx="24" cy="24" rx="5" ry="20" transform={`rotate(${deg} 24 24)`} />
      ))}
    </svg>
  )
}

/** Pinwheel / 4-blade propeller — Digital Banking. */
export function IconPinwheel({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M24 24 C24 12 30 8 38 10 C36 18 32 22 24 24Z" />
      <path d="M24 24 C36 24 40 30 38 38 C30 36 26 32 24 24Z" />
      <path d="M24 24 C24 36 18 40 10 38 C12 30 16 26 24 24Z" />
      <path d="M24 24 C12 24 8 18 10 10 C18 12 22 16 24 24Z" />
    </svg>
  )
}

/** Bow-tie X cross — Open Banking. */
export function IconCross({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M10 10 C20 18 28 18 38 10 C30 20 30 28 38 38 C28 30 20 30 10 38 C18 28 18 20 10 10Z" />
    </svg>
  )
}

/** 4-point diamond star — Loan Origination / Management. */
export function IconStar({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M24 6 C26 18 30 22 42 24 C30 26 26 30 24 42 C22 30 18 26 6 24 C18 22 22 18 24 6Z" />
    </svg>
  )
}
