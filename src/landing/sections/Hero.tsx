import { ArrowUpRight, Bell } from 'lucide-react'
import { Container, Button, MonoLabel } from '../primitives'
import { Avatar } from '../../components/Avatar'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Blue radial glow behind the visual */}
      <div className="pointer-events-none absolute right-0 top-10 h-[640px] w-[640px] translate-x-1/3 rounded-full bg-electric-glow/20 blur-[130px]" />

      <Container className="relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <h1 className="font-display text-5xl font-light leading-[1.08] tracking-tight text-white md:text-6xl">
            The new foundation of modern banking
          </h1>
          <p className="mt-6 max-w-md font-display text-base leading-relaxed text-white/55">
            We drive innovation and growth, provide seamless customer experience and operational
            excellence
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button variant="primary">Request demo</Button>
            <Button variant="outline-light">Contact us</Button>
          </div>
        </div>

        <HeroVisual />
      </Container>

      <Container className="relative pb-16">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
          <MonoLabel className="text-white/40">Trusted by:</MonoLabel>
          {['Shells', 'Snowflake', 'Loomely', 'AirBlend', 'Mistware', 'Lookout'].map((name) => (
            <span key={name} className="font-display text-sm font-semibold tracking-wide text-white/35">
              {name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  )
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-lg">
      {/* Photo placeholder */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl bg-gradient-to-br from-night-700 via-night-800 to-night-950 ring-1 ring-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(46,124,246,0.25),transparent_60%)]" />
      </div>

      {/* Floating "Recent activity" card */}
      <div className="absolute -left-4 top-12 w-60 rounded-2xl bg-white/95 p-4 shadow-2xl backdrop-blur">
        <p className="text-sm font-bold text-ink">Recent activity</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent-light to-accent text-white">
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <div className="flex-1">
            <p className="text-xs font-semibold text-ink">
              To Jin <span className="font-normal text-muted">· Work</span>
            </p>
            <p className="text-[10px] text-muted">12 jun 2022</p>
          </div>
          <span className="text-xs font-bold text-negative">-$59</span>
        </div>
      </div>

      {/* Floating balance card */}
      <div className="absolute -right-3 bottom-10 w-56 rounded-2xl bg-white p-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar name="Toni Kross" size="sm" className="!h-9 !w-9" />
            <div>
              <p className="text-xs font-semibold text-ink">Toni Kross</p>
              <p className="text-[10px] text-muted">Good Morning</p>
            </div>
          </div>
          <Bell className="h-4 w-4 text-muted" />
        </div>
        <p className="mt-3 text-[10px] text-muted">Total balance</p>
        <p className="text-lg font-bold tracking-tight text-navy-600">$42,295.00 USD</p>
      </div>
    </div>
  )
}
