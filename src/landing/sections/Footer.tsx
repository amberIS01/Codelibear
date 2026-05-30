import { ArrowRight } from 'lucide-react'
import { Container } from '../primitives'
import { Wordmark } from '../brand'

const offices = [
  {
    city: 'London',
    address: 'Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge, TN14 6EP, England, United Kingdom.',
  },
  {
    city: 'Dubai',
    address:
      'Linktia Infosystems Ltd – CB7, Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates',
  },
  {
    city: 'London',
    address:
      'Linktia Infosystems Ltd – CB7, Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India',
  },
]

const columns: { heading: string; links: string[] }[] = [
  {
    heading: 'Solutions',
    links: [
      'Core Banking CB7',
      'Digital Banking N7',
      'Open Banking',
      'Loan Origination System',
      'Loan Management System',
      'Digital Transformation',
    ],
  },
  {
    heading: 'N7 Banking',
    links: ['About Us', 'Solutions', 'Contact', 'Company', 'Careers', 'Insights', 'Core Team', 'Brand Center'],
  },
  {
    heading: 'Our Socials',
    links: ['LinkedIn', 'X'],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-night-border py-20">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[auto_1fr]">
          <Wordmark gradient className="text-8xl md:text-9xl" />

          <div className="space-y-14">
            {/* Offices */}
            <div className="grid gap-8 sm:grid-cols-3">
              {offices.map((o, i) => (
                <div key={i}>
                  <p className="font-display text-sm font-semibold text-white">{o.city}</p>
                  <p className="mt-3 text-xs leading-relaxed text-white/45">{o.address}</p>
                </div>
              ))}
            </div>

            {/* Link columns */}
            <div className="grid gap-8 sm:grid-cols-3">
              {columns.map((col) => (
                <div key={col.heading}>
                  <p className="font-display text-sm font-semibold text-white">{col.heading}</p>
                  <ul className="mt-4 space-y-3">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="flex items-center justify-between text-sm text-white/55 transition hover:text-white"
                        >
                          {link}
                          <ArrowRight className="h-3.5 w-3.5 text-electric" strokeWidth={2} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-16 text-xs leading-relaxed text-white/30">
          Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] —
          [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation
          13100992]
        </p>
      </Container>
    </footer>
  )
}
