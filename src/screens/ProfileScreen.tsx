import { ChevronRight, Headphones, LogOut, Settings, User } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Avatar } from '../components/Avatar'
import { user } from '../data'

interface MenuItem {
  label: string
  icon: LucideIcon
  danger?: boolean
}

const menu: MenuItem[] = [
  { label: 'Profile setting', icon: User },
  { label: 'Setting', icon: Settings },
  { label: 'Support', icon: Headphones },
  { label: 'Sign out', icon: LogOut, danger: true },
]

export function ProfileScreen() {
  return (
    <div className="animate-screen-in space-y-4 px-6 pb-8 pt-4">
      {/* Profile card */}
      <section className="flex flex-col items-center rounded-4xl bg-surface px-6 py-8">
        <Avatar name={user.name} size="lg" />
        <h2 className="mt-4 text-2xl font-bold text-ink">{user.name}</h2>
        <p className="mt-1 text-sm text-muted">{user.email}</p>
      </section>

      {/* Menu */}
      <nav className="space-y-3.5">
        {menu.map(({ label, icon: Icon, danger }) => (
          <button
            key={label}
            type="button"
            className="flex w-full items-center gap-4 rounded-3xl bg-surface px-4 py-4 text-left transition active:scale-[0.99]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-sm">
              <Icon className="h-5 w-5" strokeWidth={2} />
            </span>
            <span className="flex-1 text-[17px] font-semibold text-ink">{label}</span>
            {!danger && <ChevronRight className="h-5 w-5 text-ink/70" strokeWidth={2.5} />}
          </button>
        ))}
      </nav>
    </div>
  )
}
