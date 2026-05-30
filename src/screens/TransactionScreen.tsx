import { ChevronDown, TrendingDown, TrendingUp } from 'lucide-react'
import { FilterTabs } from '../components/FilterTabs'
import { TransactionRow } from '../components/TransactionRow'
import { cn } from '../lib/cn'
import { formatUSD, monthlyBalance, monthlyStats, recentActivity } from '../data'

export function TransactionScreen() {
  return (
    <div className="animate-screen-in space-y-7 px-6 pb-8 pt-2">
      {/* Stats card */}
      <section className="rounded-4xl bg-surface p-5">
        <header className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted">{monthlyBalance.period}</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-navy-600">
              {formatUSD(monthlyBalance.total)} <span className="text-xl font-semibold">USD</span>
            </p>
          </div>
          <button
            type="button"
            className="flex items-center gap-1 rounded-xl border border-black/10 px-2.5 py-1.5 text-sm font-medium text-muted"
          >
            M <ChevronDown className="h-4 w-4" />
          </button>
        </header>

        {/* Bar chart */}
        <div className="mt-6 flex h-44 items-end justify-between gap-3">
          {monthlyStats.map((m, i) => {
            const isHighlight = i === monthlyBalance.highlightIndex
            return (
              <div key={m.label} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
                <div
                  className={cn(
                    'w-full rounded-full transition-all',
                    isHighlight ? 'bg-navy-deep' : 'bg-black/[0.06]',
                  )}
                  style={{ height: `${m.value * 100}%` }}
                />
                <span className="text-xs font-semibold text-ink">{m.label}</span>
              </div>
            )
          })}
        </div>

        <div className="mt-5 border-t border-black/[0.06] pt-5">
          <div className="grid grid-cols-2 divide-x divide-black/[0.06]">
            <StatPill icon="down" label="Income" value={monthlyBalance.income} />
            <StatPill icon="up" label="Spend" value={monthlyBalance.spend} className="pl-5" />
          </div>
        </div>
      </section>

      {/* Recent activity */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-ink">Recent activity</h2>
        <FilterTabs />
        <div>
          {recentActivity.slice(0, 3).map((txn, i, arr) => (
            <TransactionRow key={txn.id} txn={txn} divider={i < arr.length - 1} />
          ))}
        </div>
      </section>
    </div>
  )
}

function StatPill({
  icon,
  label,
  value,
  className,
}: {
  icon: 'up' | 'down'
  label: string
  value: number
  className?: string
}) {
  const Icon = icon === 'down' ? TrendingDown : TrendingUp
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-ink shadow-sm">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="text-lg font-bold text-ink">{formatUSD(value)}</p>
      </div>
    </div>
  )
}
