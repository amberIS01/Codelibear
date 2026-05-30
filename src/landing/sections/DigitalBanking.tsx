import { Container, Button, ArrowLink, CheckItem } from '../primitives'
import { MockPhone } from '../MockPhone'

export function DigitalBanking() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-frost-50 to-frost text-frost-ink">
      {/* Faint line-art swooshes */}
      <div className="pointer-events-none absolute -left-20 top-40 h-[600px] w-[600px] rounded-full border border-electric/10" />
      <div className="pointer-events-none absolute right-0 top-[55%] h-[500px] w-[500px] rounded-full border border-electric/10" />

      <Container className="relative space-y-28 py-24">
        {/* Row 1 — intro + Home phone + compliance list */}
        <div className="grid items-center gap-12 lg:grid-cols-3">
          <div>
            <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-frost-ink">
              Digital banking out-of-the-box
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-frost-muted">
              N7 helps your financial institution improve the client experience, automate and
              optimize procedures
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Button variant="primary">Request demo</Button>
              <ArrowLink>Learn more</ArrowLink>
            </div>
          </div>

          <MockPhone screen="home" width={290} className="mx-auto" />

          <div>
            <h3 className="font-display text-xl font-semibold text-frost-ink">
              Fully compliant with regulatory requirement
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-frost-muted">
              The governance of risk management with regulations is achieved by our risk management
              framework that is fully integrated to work with digital bank's operational-risk
              protocols and procedures.
            </p>
            <ul className="mt-6 space-y-3 text-[15px] font-medium text-frost-ink">
              <li>Pre-integrated Security System</li>
              <li>Fully Compliant With Regulatory Requirement</li>
              <li>Digitally Connected Core</li>
            </ul>
          </div>
        </div>

        {/* Row 2 — text + Transaction phone */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="max-w-md">
            <h3 className="font-display text-2xl font-semibold text-frost-ink">No legacy IT systems</h3>
            <p className="mt-4 text-sm leading-relaxed text-frost-muted">
              Our Digital Banking solution and multilayered approach help financial institutions take
              advantage of digital transformation by ensuring customer trust and regulatory
              compliance.
            </p>
            <ul className="mt-7 space-y-4 text-frost-ink">
              <CheckItem>Adaptive &amp; Intelligent API monetization</CheckItem>
              <CheckItem>Ambient User Experience</CheckItem>
              <CheckItem>Cloud-native With lower TCO</CheckItem>
            </ul>
          </div>
          <MockPhone screen="transaction" width={290} className="mx-auto lg:ml-auto lg:mr-0" />
        </div>

        {/* Row 3 — Profile phone + text */}
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <MockPhone screen="profile" width={290} className="order-2 mx-auto lg:order-1 lg:mr-auto lg:ml-0" />
          <div className="order-1 max-w-md lg:order-2">
            <h3 className="font-display text-2xl font-semibold text-frost-ink">No traditional branches</h3>
            <p className="mt-4 text-sm leading-relaxed text-frost-muted">
              Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing
              risks and optimising operational costs for a seamless branchless experience.
            </p>
            <ul className="mt-7 space-y-4 text-frost-ink">
              <CheckItem>Branchless &amp; Paperless Banking</CheckItem>
              <CheckItem>Digital Transformation Capability</CheckItem>
              <CheckItem>Optimized, Adoptable and Scalable</CheckItem>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
