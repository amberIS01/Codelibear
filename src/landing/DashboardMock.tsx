import { cn } from '../lib/cn'

/**
 * Stylized "AML / KYC dashboard" mock used as the floating product imagery in
 * the CB7 sections. Not a pixel copy of the Figma screenshots — a convincing
 * on-brand recreation built from divs + SVG.
 */
export function DashboardMock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'w-[360px] overflow-hidden rounded-2xl bg-white text-ink shadow-2xl ring-1 ring-black/5',
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/5 px-5 py-3">
        <p className="text-sm font-bold">AML Dashboard</p>
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-black/10" />
          <span className="h-2 w-2 rounded-full bg-black/10" />
          <span className="h-2 w-2 rounded-full bg-black/10" />
        </div>
      </div>

      <div className="space-y-4 p-5">
        {/* Stat tiles */}
        <div className="grid grid-cols-3 gap-3">
          <Stat value="450" label="Total STR" tone="text-negative" />
          <Stat value="940" label="STR Filed" tone="text-amber-500" />
          <Stat value="3" label="Pending" tone="text-positive" />
        </div>

        {/* Donut + legend */}
        <div className="flex items-center gap-5 rounded-xl bg-surface p-4">
          <div
            className="relative h-24 w-24 rounded-full"
            style={{
              background:
                'conic-gradient(#f43f5e 0 32%, #f59e0b 32% 56%, #2e7cf6 56% 82%, #22c55e 82% 100%)',
            }}
          >
            <div className="absolute inset-[22%] rounded-full bg-surface" />
          </div>
          <div className="space-y-2 text-[11px]">
            {[
              ['#f43f5e', 'Suspicious'],
              ['#f59e0b', 'Flagged'],
              ['#2e7cf6', 'Reviewed'],
              ['#22c55e', 'Cleared'],
            ].map(([c, l]) => (
              <div key={l} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: c }} />
                <span className="text-muted">{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini bar chart */}
        <div className="rounded-xl bg-surface p-4">
          <p className="mb-3 text-[11px] font-semibold text-muted">STR Summary</p>
          <div className="flex h-16 items-end gap-2">
            {[40, 65, 35, 80, 55, 70, 45].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-electric-glow to-electric-bright"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* Table rows */}
        <div className="space-y-2">
          {['Branch 01', 'Branch 02', 'Branch 03'].map((b, i) => (
            <div key={b} className="flex items-center justify-between text-[11px]">
              <span className="text-muted">{b}</span>
              <span className="h-1.5 w-24 rounded-full bg-black/[0.06]">
                <span
                  className="block h-full rounded-full bg-electric"
                  style={{ width: `${[70, 45, 88][i]}%` }}
                />
              </span>
              <span className="font-semibold">{[27, 18, 31][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Stat({ value, label, tone }: { value: string; label: string; tone: string }) {
  return (
    <div className="rounded-xl bg-surface p-3">
      <p className={cn('text-xl font-bold', tone)}>{value}</p>
      <p className="text-[10px] text-muted">{label}</p>
    </div>
  )
}
