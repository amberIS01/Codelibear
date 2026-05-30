import { CreditCard, Home, Repeat, User } from 'lucide-react'
import type { TabId } from '../types'
import { cn } from '../lib/cn'

interface NavItem {
  id: TabId
  label: string
  icon: typeof Home
}

const items: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'transaction', label: 'Transaction', icon: Repeat },
  { id: 'profile', label: 'Profile', icon: User },
]

interface BottomNavProps {
  active: TabId
  onChange: (tab: TabId) => void
}

/** Shared bottom tab bar. The active tab gets a navy color + top indicator. */
export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="shrink-0 bg-surface/90 px-6 pb-6 pt-3 backdrop-blur">
      <ul className="flex items-center justify-between">
        {items.map(({ id, label, icon: Icon }) => {
          const isActive = id === active
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onChange(id)}
                className="relative flex flex-col items-center gap-1 px-1 outline-none"
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <span className="absolute -top-3 h-1 w-6 rounded-full bg-navy" />
                )}
                <Icon
                  className={cn('h-6 w-6 transition-colors', isActive ? 'text-navy' : 'text-muted')}
                  strokeWidth={isActive ? 2.4 : 2}
                />
                <span
                  className={cn(
                    'text-[11px] font-medium transition-colors',
                    isActive ? 'text-navy' : 'text-muted',
                  )}
                >
                  {label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
