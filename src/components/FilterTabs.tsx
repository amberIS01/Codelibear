import { useState } from 'react'
import { cn } from '../lib/cn'

const filters = ['This Day', 'This Week', 'This Month', '6 Month'] as const

/** Pill-style period filter used above activity lists. Defaults to "This Week". */
export function FilterTabs() {
  const [active, setActive] = useState(1)

  return (
    <div className="flex items-center gap-2 overflow-x-auto phone-scroll">
      {filters.map((label, i) => {
        const isActive = i === active
        return (
          <button
            key={label}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-colors',
              isActive ? 'bg-navy text-white' : 'bg-surface text-muted',
            )}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
