import type { ReactNode } from 'react'
import { StatusBar } from './StatusBar'
import { BottomNav } from './BottomNav'
import type { TabId } from '../types'

interface PhoneShellProps {
  children: ReactNode
  active: TabId
  onTabChange: (tab: TabId) => void
}

/** The device frame: notch, status bar, scrollable screen area, and the bottom nav. */
export function PhoneShell({ children, active, onTabChange }: PhoneShellProps) {
  return (
    <div className="relative h-[844px] w-[390px] max-w-full overflow-hidden rounded-[3rem] border-[10px] border-navy-deep bg-white shadow-phone">
      {/* Dynamic island / notch */}
      <div className="pointer-events-none absolute left-1/2 top-3 z-20 h-7 w-28 -translate-x-1/2 rounded-full bg-navy-deep" />

      <div className="flex h-full flex-col">
        <StatusBar />
        <main className="phone-scroll flex-1 overflow-y-auto">{children}</main>
        <BottomNav active={active} onChange={onTabChange} />
      </div>

      {/* Home indicator */}
      <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 h-1.5 w-32 -translate-x-1/2 rounded-full bg-navy-deep/80" />
    </div>
  )
}
