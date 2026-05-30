import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '../lib/cn'

/** Centred max-width content column. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-site px-6 md:px-10', className)}>{children}</div>
}

/** Small uppercase mono eyebrow / tag label. */
export function MonoLabel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span className={cn('font-mono text-xs uppercase tracking-[0.18em]', className)}>
      {children}
    </span>
  )
}

type ButtonVariant = 'primary' | 'outline-light' | 'outline-dark'

const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-electric-glow to-electric-bright text-white shadow-[0_12px_30px_-10px_rgba(30,107,255,0.7)] hover:brightness-110',
  'outline-light': 'border border-white/25 text-white hover:bg-white/5',
  'outline-dark': 'border border-frost-ink/20 text-frost-ink hover:bg-frost-ink/5',
}

/** Pill button with mono uppercase label, matching the design's CTAs. */
export function Button({
  children,
  variant = 'primary',
  className,
}: {
  children: ReactNode
  variant?: ButtonVariant
  className?: string
}) {
  return (
    <button
      type="button"
      className={cn(
        'rounded-xl px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition',
        buttonStyles[variant],
        className,
      )}
    >
      {children}
    </button>
  )
}

/** "LEARN MORE →" style inline link. */
export function ArrowLink({
  children = 'Learn more',
  className,
}: {
  children?: ReactNode
  className?: string
}) {
  return (
    <a
      href="#"
      className={cn(
        'inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-electric transition hover:gap-3',
        className,
      )}
    >
      <span className="underline decoration-electric/40 underline-offset-4">{children}</span>
      <ArrowRight className="h-4 w-4" strokeWidth={2} />
    </a>
  )
}

/** Blue circular check + label, used in the feature lists. */
export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-electric text-white">
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3}>
          <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-[15px] leading-snug">{children}</span>
    </li>
  )
}
