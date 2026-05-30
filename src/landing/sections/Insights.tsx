import { Container, Button, ArrowLink, MonoLabel } from '../primitives'
import { XPattern } from '../brand'

const articles = Array.from({ length: 2 }, (_, i) => ({
  id: i,
  tag: 'Getting started',
  title: 'How to transition from a traditional to a digital bank',
  author: 'David Grohl',
  date: '17/08/24',
}))

export function Insights() {
  return (
    <section className="py-24">
      <Container className="grid items-start gap-12 lg:grid-cols-[0.8fr_2fr]">
        <div>
          <h2 className="font-display text-4xl font-light leading-tight tracking-tight text-white md:text-5xl">
            Get yourself up-to-speed on all the things happening in fintech
          </h2>
          <div className="mt-8">
            <Button variant="outline-light">Insights</Button>
          </div>
        </div>

        <div>
          <div className="grid gap-6 sm:grid-cols-2">
            {articles.map((a) => (
              <article
                key={a.id}
                className="overflow-hidden rounded-2xl border border-night-border bg-night-900"
              >
                <div className="grid aspect-[16/9] place-items-center bg-[#0B1730]">
                  <XPattern className="h-32 w-32" />
                </div>
                <div className="p-6">
                  <MonoLabel className="text-electric">{a.tag}</MonoLabel>
                  <h3 className="mt-3 font-display text-xl font-medium leading-snug text-white">
                    {a.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/45">
                    {a.author} &nbsp; {a.date}
                  </p>
                  <Button variant="outline-light" className="mt-6 w-full">
                    Read more
                  </Button>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-right">
            <ArrowLink>Read all insights</ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
