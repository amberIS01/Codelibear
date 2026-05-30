import { Container, Button, ArrowLink, CheckItem } from '../primitives'
import { DashboardMock } from '../DashboardMock'

const whatYouGet = [
  'Customer-On Boarding',
  'Managing deposits and withdrawals',
  'Transaction management',
  'Interest Calculation',
  'Payments processing (cash, cheques, mandates, NEFT, RTGS etc)',
  'CRM Activities',
  'Configuring New Banking Products',
  'Loan disbursal and Loan management',
  'Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.',
]

export function CoreBanking() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Giant faint "7" watermark */}
      <span className="pointer-events-none absolute -left-10 top-10 select-none font-display text-[28rem] font-bold leading-none text-white/[0.02]">
        7
      </span>
      <div className="pointer-events-none absolute right-0 top-20 h-[500px] w-[500px] translate-x-1/4 rounded-full bg-electric-glow/15 blur-[130px]" />

      {/* Part A — intro + dashboards */}
      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-white md:text-5xl">
            A complete cloud-based core banking.
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-white/55">
            Faster time to market with our cloud-based core banking services
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button variant="primary">Request demo</Button>
            <ArrowLink>Learn more</ArrowLink>
          </div>
        </div>

        <div className="relative h-[440px]">
          <DashboardMock className="absolute right-0 top-0 scale-95" />
          <DashboardMock className="absolute -left-2 bottom-0 hidden scale-90 opacity-95 md:block" />
        </div>
      </Container>

      {/* Part B — "Run a more efficient..." + checklist */}
      <Container className="relative mt-28 grid items-center gap-14 lg:grid-cols-2">
        <div className="relative order-2 h-[420px] lg:order-1">
          <DashboardMock className="absolute left-0 top-0" />
        </div>

        <div className="order-1 lg:order-2">
          <h3 className="font-display text-2xl font-light leading-snug text-white md:text-3xl">
            Run a more efficient, flexible, and digitally connected core banking system
          </h3>
          <p className="mt-7 font-mono text-xs uppercase tracking-[0.18em] text-electric">
            What you will get:
          </p>
          <ul className="mt-5 grid gap-x-10 gap-y-4 text-white/80 sm:grid-cols-2">
            {whatYouGet.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
