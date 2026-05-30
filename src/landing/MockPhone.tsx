import { StatusBar } from '../components/StatusBar'
import { BottomNav } from '../components/BottomNav'
import { HomeScreen } from '../screens/HomeScreen'
import { TransactionScreen } from '../screens/TransactionScreen'
import { ProfileScreen } from '../screens/ProfileScreen'
import type { TabId } from '../types'

const screens: Record<'home' | 'transaction' | 'profile', () => JSX.Element> = {
  home: HomeScreen,
  transaction: TransactionScreen,
  profile: ProfileScreen,
}

const DESIGN_W = 390
const DESIGN_H = 780

interface MockPhoneProps {
  screen: 'home' | 'transaction' | 'profile'
  width?: number
  className?: string
}

/**
 * Renders one of the real app screens inside a static phone frame, scaled to
 * `width`. Reuses the exact components built for the standalone app so the
 * landing-page mockups are pixel-identical to the product.
 */
export function MockPhone({ screen, width = 300, className }: MockPhoneProps) {
  const scale = width / DESIGN_W
  const Screen = screens[screen]

  return (
    <div className={className} style={{ width, height: DESIGN_H * scale }}>
      <div
        style={{ width: DESIGN_W, height: DESIGN_H, transform: `scale(${scale})`, transformOrigin: 'top left' }}
        className="relative flex flex-col overflow-hidden rounded-[2.8rem] border-[9px] border-night-950 bg-white shadow-2xl"
      >
        <div className="pointer-events-none absolute left-1/2 top-3 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-night-950" />
        <StatusBar />
        <div className="phone-scroll flex-1 overflow-hidden">
          <Screen />
        </div>
        <BottomNav active={screen as TabId} onChange={() => {}} />
      </div>
    </div>
  )
}
