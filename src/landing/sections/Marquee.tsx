const Phrase = () => (
  <div className="flex shrink-0 items-center gap-8 pr-8 font-display text-2xl font-medium md:text-3xl">
    <span className="text-frost-ink">N7</span>
    <span className="text-frost-muted">Say 👋 to the new way of banking</span>
    <span className="text-stroke text-frost-ink">CB7</span>
    <span className="text-frost-muted">Say 👋 to the new way of banking</span>
  </div>
)

/** Light-background scrolling ticker that opens the Digital Banking section. */
export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-frost-ink/5 bg-frost py-6">
      <div className="flex w-max animate-marquee">
        <Phrase />
        <Phrase />
      </div>
    </div>
  )
}
