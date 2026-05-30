import type { ComponentType } from 'react'
import { Container, Button, ArrowLink } from '../primitives'
import { IconFlower, IconPinwheel, IconCross, IconStar } from '../SolutionIcons'

interface Solution {
  title: string
  body: string
  icon: ComponentType<{ className?: string }>
  badge?: string
}

const solutions: Solution[] = [
  {
    title: 'Core Banking CB7',
    icon: IconFlower,
    body: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
  },
  {
    title: 'Digital Banking N7',
    icon: IconPinwheel,
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
  {
    title: 'Open Banking',
    icon: IconCross,
    body: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
  },
  {
    title: 'Loan Origination System',
    icon: IconStar,
    badge: 'NBFC',
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
  {
    title: 'Loan Management System',
    icon: IconPinwheel,
    badge: 'NBFC',
    body: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients',
  },
]

export function Solutions() {
  return (
    <section className="py-24">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.6fr]">
        <div>
          <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-white md:text-5xl">
            All of our solutions are tailor-made to your needs
          </h2>
          <div className="mt-8">
            <Button variant="outline-light">Request demo</Button>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
          {solutions.map((s) => (
            <SolutionCard key={s.title} {...s} />
          ))}
        </div>
      </Container>
    </section>
  )
}

function SolutionCard({ title, body, icon: Icon, badge }: Solution) {
  return (
    <article>
      <div className="flex items-start justify-between">
        <Icon className="h-10 w-10 text-white/80" />
        {badge && (
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            {badge}
          </span>
        )}
      </div>
      <h3 className="mt-5 font-display text-xl font-medium text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/50">{body}</p>
      <div className="mt-5">
        <ArrowLink>Learn more</ArrowLink>
      </div>
    </article>
  )
}
