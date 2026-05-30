import { ArrowLeft, ArrowRight, Zap } from 'lucide-react'
import { Container, Button, ArrowLink, MonoLabel } from '../primitives'
import { XPattern } from '../brand'

export function CaseStudies() {
  return (
    <section className="py-24">
      <Container>
        <h2 className="text-center font-display text-4xl font-light tracking-tight text-white md:text-6xl">
          Our Case Studies
        </h2>

        {/* Featured case study */}
        <div className="mt-16 overflow-hidden rounded-[2rem] border border-night-border bg-night-900">
          <div className="grid lg:grid-cols-2">
            <div className="grid place-items-center bg-[#0B1730] p-10">
              <XPattern className="h-48 w-48" />
            </div>
            <div className="flex flex-col justify-center gap-6 p-10 md:p-14">
              <MonoLabel className="text-electric">Getting started</MonoLabel>
              <h3 className="font-display text-3xl font-light leading-tight text-white md:text-4xl">
                How we help brand reach out to more people
              </h3>
              <div className="flex items-center gap-2 text-white/50">
                <Zap className="h-5 w-5 fill-white/40 text-white/40" />
                <span className="font-display text-lg font-semibold">Zoomerr</span>
              </div>
              <Button variant="outline-light" className="w-full">
                Read more
              </Button>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="relative mt-10 flex items-center justify-center gap-5">
          <CircleArrow direction="left" />
          <div className="flex items-center gap-2">
            <Dot />
            <Dot active />
            <Dot />
            <Dot />
          </div>
          <CircleArrow direction="right" />
          <div className="absolute right-0 hidden md:block">
            <ArrowLink>View all</ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  )
}

function CircleArrow({ direction }: { direction: 'left' | 'right' }) {
  const Icon = direction === 'left' ? ArrowLeft : ArrowRight
  return (
    <button
      type="button"
      className="grid h-12 w-12 place-items-center rounded-full border border-electric/60 text-electric transition hover:bg-electric/10"
      aria-label={direction === 'left' ? 'Previous' : 'Next'}
    >
      <Icon className="h-5 w-5" strokeWidth={2} />
    </button>
  )
}

function Dot({ active = false }: { active?: boolean }) {
  return (
    <span
      className={
        active ? 'h-2 w-7 rounded-full bg-electric' : 'h-2 w-2 rounded-full bg-white/20'
      }
    />
  )
}
