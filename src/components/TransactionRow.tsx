import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import type { Transaction } from '../data'
import { formatUSD } from '../data'
import { cn } from '../lib/cn'

interface TransactionRowProps {
  txn: Transaction
  divider?: boolean
}

/** A single activity / transaction line — shared by Home and Transaction screens. */
export function TransactionRow({ txn, divider = true }: TransactionRowProps) {
  const isOut = txn.direction === 'out'

  return (
    <div
      className={cn(
        'flex items-center gap-3.5 py-3.5',
        divider && 'border-b border-black/[0.06]',
      )}
    >
      <div
        className={cn(
          'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white',
          isOut
            ? 'bg-gradient-to-br from-accent-light to-accent'
            : 'bg-gradient-to-br from-brand-light to-navy-600',
        )}
      >
        {isOut ? (
          <ArrowUpRight className="h-5 w-5" strokeWidth={2.5} />
        ) : (
          <ArrowDownLeft className="h-5 w-5" strokeWidth={2.5} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[15px] font-semibold text-ink">
          {txn.party} <span className="font-normal text-muted">· {txn.category}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted">{txn.date}</p>
      </div>

      <span
        className={cn(
          'shrink-0 text-[15px] font-semibold',
          isOut ? 'text-negative' : 'text-positive',
        )}
      >
        {formatUSD(isOut ? -txn.amount : txn.amount, true)}
      </span>
    </div>
  )
}
