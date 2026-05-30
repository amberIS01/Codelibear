import { Container, Button } from '../primitives'

interface PaperlessBannerProps {
  brand: 'CB7' | 'N7'
  body: string
  /** Card = inset rounded panel; full-bleed = large section before the footer. */
  card?: boolean
}

export function PaperlessBanner({ brand, body, card = true }: PaperlessBannerProps) {
  const inner = (
    <div className="relative overflow-hidden">
      {/* Faint brand watermark */}
      <span className="pointer-events-none absolute -right-6 -top-16 select-none font-display text-[16rem] font-bold leading-none text-white/[0.025]">
        {brand}
      </span>

      <div className="relative grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-white md:text-5xl">
            Take the full advantage of going paper-less now.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/45">{body}</p>
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          <Button variant="outline-light">Contact us</Button>
          <Button variant="primary">Request demo</Button>
        </div>
      </div>
    </div>
  )

  if (card) {
    return (
      <Container className="py-12">
        <div className="rounded-[2rem] border border-night-border bg-night-900 p-10 md:p-14">{inner}</div>
      </Container>
    )
  }

  return (
    <section className="py-24">
      <Container>{inner}</Container>
    </section>
  )
}
