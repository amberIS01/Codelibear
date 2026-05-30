import { Eye, Plus, Settings, Snowflake, Wifi } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { formatUSD, user } from '../data'

const actions: { label: string; icon: LucideIcon }[] = [
  { label: 'Freeze', icon: Snowflake },
  { label: 'Details', icon: Eye },
  { label: 'Settings', icon: Settings },
]

const spendLimit = { used: 2640, total: 5000 }

export function CardScreen() {
  const pct = Math.round((spendLimit.used / spendLimit.total) * 100)

  return (
    <div className="animate-screen-in space-y-7 px-6 pb-8 pt-2">
      <header className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-ink">My Cards</h2>
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full bg-navy text-white shadow-sm"
          aria-label="Add card"
        >
          <Plus className="h-5 w-5" strokeWidth={2.4} />
        </button>
      </header>

      {/* Virtual card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-600 via-navy to-navy-deep p-6 text-white shadow-card">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-12 -left-6 h-36 w-36 rounded-full bg-white/5" />

        <div className="relative flex items-start justify-between">
          <span className="text-xl font-bold tracking-tight">N7</span>
          <Wifi className="h-6 w-6 rotate-90 opacity-80" strokeWidth={2.2} />
        </div>

        <div className="relative mt-8 h-9 w-12 rounded-md bg-gradient-to-br from-amber-200 to-amber-400/80" />

        <p className="relative mt-5 text-xl font-semibold tracking-[0.18em]">
          5412 •••• •••• 7390
        </p>

        <div className="relative mt-6 flex items-end justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-wide text-white/60">Card Holder</p>
            <p className="text-sm font-medium">{user.name}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-white/60">Expires</p>
            <p className="text-sm font-medium">09/27</p>
          </div>
          <div className="flex items-center">
            <span className="h-7 w-7 rounded-full bg-rose-500/90" />
            <span className="-ml-3 h-7 w-7 rounded-full bg-amber-400/90" />
          </div>
        </div>
      </div>

      {/* Card actions */}
      <div className="grid grid-cols-3 gap-3">
        {actions.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="flex flex-col items-center gap-2 rounded-2xl bg-surface py-4 transition active:scale-95"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-navy shadow-sm">
              <Icon className="h-5 w-5" strokeWidth={2} />
            </span>
            <span className="text-[12px] font-medium text-ink">{label}</span>
          </button>
        ))}
      </div>

      {/* Spending limit */}
      <section className="rounded-3xl bg-surface p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-ink">Monthly spending limit</p>
          <p className="text-sm text-muted">{pct}%</p>
        </div>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-black/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand to-navy"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-3 text-xs text-muted">
          <span className="font-semibold text-ink">{formatUSD(spendLimit.used)}</span> spent of{' '}
          {formatUSD(spendLimit.total)}
        </p>
      </section>
    </div>
  )
}
