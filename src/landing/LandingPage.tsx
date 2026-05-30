import { NavBar } from './sections/NavBar'
import { Hero } from './sections/Hero'
import { Solutions } from './sections/Solutions'
import { CoreBanking } from './sections/CoreBanking'
import { PaperlessBanner } from './sections/PaperlessBanner'
import { Marquee } from './sections/Marquee'
import { DigitalBanking } from './sections/DigitalBanking'
import { Insights } from './sections/Insights'
import { CaseStudies } from './sections/CaseStudies'
import { Footer } from './sections/Footer'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-night-950 font-display text-white antialiased">
      <NavBar />
      <Hero />
      <Solutions />
      <CoreBanking />
      <PaperlessBanner
        brand="CB7"
        body="CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations"
      />
      <Marquee />
      <DigitalBanking />
      <PaperlessBanner
        brand="N7"
        body="N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations"
      />
      <Insights />
      <CaseStudies />
      <PaperlessBanner
        brand="N7"
        card={false}
        body="CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations"
      />
      <Footer />
    </div>
  )
}
