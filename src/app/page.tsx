import { DashboardPreview } from "@/components/dashboard-preview";
import { FaqList } from "@/components/faq-list";
import { PricingCards } from "@/components/pricing-cards";
import { Badge, ButtonLink, Card, CheckIcon, Container, SectionHeading, SoonButton } from "@/components/ui";
import { faqs, home, site } from "@/content/en";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "ProductivityApplication",
      operatingSystem: "Web",
      description: site.description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section aria-labelledby="hero-title" className="overflow-hidden">
        <Container className="pb-16 pt-16 sm:pt-24">
          <div className="animate-rise mx-auto max-w-3xl text-center">
            <Badge tone="accent">{home.badge}</Badge>
            <h1 id="hero-title" className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              {home.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty sm:text-xl">{home.sub}</p>
            <div className="mt-9 flex flex-wrap items-start justify-center gap-3">
              <SoonButton label={home.primary} note={home.primaryNote} />
              <ButtonLink href="/features/" variant="secondary">
                {home.secondary}
              </ButtonLink>
            </div>
          </div>
          <div className="animate-rise mx-auto mt-16 max-w-5xl [animation-delay:150ms]">
            <DashboardPreview />
          </div>
        </Container>
      </section>

      {/* AI assistant demonstration */}
      <section aria-labelledby="assistant-title" className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading id="assistant-title" eyebrow={home.assistant.eyebrow} title={home.assistant.title} body={home.assistant.body} />
          <Card className="space-y-4 p-6 sm:p-8">
            <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-accent px-4 py-3 text-sm text-accent-fg">{home.assistant.user}</div>
            <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-surface-2 px-4 py-3 text-sm leading-relaxed">{home.assistant.ai}</div>
            <Badge tone="accent">{home.assistant.memoryChip}</Badge>
          </Card>
        </Container>
      </section>

      {/* Personal memory */}
      <section aria-labelledby="memory-title" className="bg-surface-2/60 py-20">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading id="memory-title" eyebrow={home.memory.eyebrow} title={home.memory.title} body={home.memory.body} />
              <ul className="mt-10 grid gap-6 sm:grid-cols-3">
                {home.memory.points.map((p) => (
                  <li key={p.title}>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Card className="shadow-[0_20px_60px_-35px_rgba(0,0,0,0.3)]">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{home.memory.cardTitle}</p>
                <Badge>{home.memory.cardCategory}</Badge>
              </div>
              <p className="mt-3 leading-relaxed">{home.memory.cardText}</p>
              <div aria-hidden="true" className="mt-5 flex gap-2">
                <span className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg">{home.memory.approve}</span>
                <span className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted">{home.memory.dismiss}</span>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Productivity */}
      <section aria-labelledby="productivity-title" className="py-20">
        <Container>
          <SectionHeading id="productivity-title" eyebrow={home.productivity.eyebrow} title={home.productivity.title} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {home.productivity.items.map((item) => (
              <Card key={item.title}>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="py-20">
        <Container>
          <SectionHeading id="how-title" eyebrow={home.how.eyebrow} title={home.how.title} center />
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {home.how.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line p-6">
                <span className="font-display text-3xl text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Key benefits */}
      <section aria-labelledby="benefits-title" className="py-20">
        <Container>
          <SectionHeading id="benefits-title" eyebrow={home.benefits.eyebrow} title={home.benefits.title} />
          <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {home.benefits.items.map((b) => (
              <div key={b.title} className="border-t border-line pt-6">
                <dt className="font-display text-xl">{b.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{b.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Privacy and security */}
      <section aria-labelledby="privacy-title" className="py-20">
        <Container>
          <div className="rounded-3xl bg-fg px-6 py-14 text-bg sm:px-12">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] opacity-70">{home.privacy.eyebrow}</p>
            <h2 id="privacy-title" className="mt-3 max-w-2xl font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">
              {home.privacy.title}
            </h2>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {home.privacy.items.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                  <CheckIcon className="mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm opacity-70">{home.privacy.note}</p>
          </div>
        </Container>
      </section>

      {/* Pricing preview */}
      <section aria-labelledby="pricing-title" className="py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="pricing-title" eyebrow={home.pricingPreview.eyebrow} title={home.pricingPreview.title} />
            <ButtonLink href="/pricing/" variant="secondary">
              {home.pricingPreview.link}
            </ButtonLink>
          </div>
          <div className="mt-12">
            <PricingCards />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="py-20">
        <Container className="max-w-3xl">
          <SectionHeading id="faq-title" title={home.faqTitle} center />
          <div className="mt-10">
            <FaqList />
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section aria-labelledby="final-title" className="pt-10">
        <Container>
          <div className="rounded-3xl border border-line bg-[radial-gradient(80%_120%_at_50%_0%,var(--accent-soft),var(--surface))] px-6 py-16 text-center">
            <h2 id="final-title" className="mx-auto max-w-2xl font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">
              {home.final.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">{home.final.body}</p>
            <div className="mt-8">
              <ButtonLink href="/features/">{home.final.cta}</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
