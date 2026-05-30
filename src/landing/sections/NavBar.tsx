import { Container, Button } from '../primitives'
import { Wordmark } from '../brand'

const links = ['Solutions', 'Resources', 'About us']

export function NavBar() {
  return (
    <Container className="pt-6">
      <nav className="flex items-center justify-between rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur">
        <span className="grid h-9 w-12 place-items-center rounded-lg border border-white/15">
          <Wordmark className="text-lg" />
        </span>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                className="font-mono text-xs uppercase tracking-[0.16em] text-white/65 transition hover:text-white"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <Button variant="outline-light" className="!px-5 !py-2.5">
          Request demo
        </Button>
      </nav>
    </Container>
  )
}
