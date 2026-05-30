import { ArrowLeftRight, Bell, LayoutGrid, Plus } from 'lucide-react'
import { Avatar } from '../components/Avatar'
import { FilterTabs } from '../components/FilterTabs'
import { TransactionRow } from '../components/TransactionRow'
import { formatUSD, recentActivity, user } from '../data'

const quickActions = [
  { label: 'Fund Transfer', icon: ArrowLeftRight },
  { label: 'Add Money', icon: Plus },
  { label: 'More', icon: LayoutGrid },
]

export function HomeScreen() {
  return (
    <div className="animate-screen-in space-y-7 px-6 pb-8 pt-2">
      {/* Balance card */}
      <section className="rounded-4xl bg-gradient-to-br from-[#FCEEE1] via-white to-[#EEF0FF] p-5 shadow-card ring-1 ring-black/[0.04]">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar name={user.name} size="sm" />
            <div>
              <p className="text-[15px] font-semibold leading-tight text-ink">{user.name}</p>
              <p className="text-xs text-muted">{user.greeting}</p>
            </div>
          </div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/70 text-ink shadow-sm"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" strokeWidth={2} />
          </button>
        </header>

        <div className="mt-6">
          <p className="text-xs text-muted">Total balance</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-navy-600">
            {formatUSD(user.balance)} <span className="text-xl font-semibold">USD</span>
          </p>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {quickActions.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className="flex flex-col items-center gap-2 rounded-2xl bg-white/70 py-3 text-center shadow-sm transition active:scale-95"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-navy/5 text-navy">
                <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
              </span>
              <span className="text-[11px] font-medium text-ink">{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Recent activity */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-ink">Recent activity</h2>
        <FilterTabs />
        <div>
          {recentActivity.map((txn, i) => (
            <TransactionRow key={txn.id} txn={txn} divider={i < recentActivity.length - 1} />
          ))}
        </div>
      </section>
    </div>
  )
}
