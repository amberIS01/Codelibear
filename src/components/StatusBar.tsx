import { Signal, Wifi } from 'lucide-react'

/** iOS-style status bar pinned to the top of the phone screen. */
export function StatusBar() {
  return (
    <div className="flex items-center justify-between px-7 pt-3 pb-1 text-ink">
      <span className="text-sm font-semibold tracking-tight">9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal className="h-4 w-4" strokeWidth={2.4} />
        <Wifi className="h-4 w-4" strokeWidth={2.4} />
        <Battery />
      </div>
    </div>
  )
}

function Battery() {
  return (
    <div className="flex items-center gap-0.5">
      <div className="relative h-3.5 w-6 rounded-[3px] border border-ink/80 p-[1.5px]">
        <div className="h-full w-[80%] rounded-[1px] bg-ink" />
      </div>
      <div className="h-1.5 w-[2px] rounded-r bg-ink/80" />
    </div>
  )
}
