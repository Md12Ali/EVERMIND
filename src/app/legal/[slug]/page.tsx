import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import { legalDocs, legalNotice, legalUpdated } from "@/content/legal";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return legalDocs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = legalDocs.find((d) => d.slug === slug);
  return doc ? { title: doc.title, description: doc.summary } : {};
}

export default async function LegalPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = legalDocs.find((d) => d.slug === slug);
  if (!doc) notFound();

  return (
    <Container className="max-w-3xl pt-16 sm:pt-24">
      <h1 className="font-display text-4xl font-medium tracking-tight sm:text-5xl">{doc.title}</h1>
      <p className="mt-3 text-sm text-muted">{legalUpdated}</p>
      <p role="note" className="mt-8 rounded-xl border border-line bg-accent-soft px-5 py-4 text-sm font-medium leading-relaxed">
        {legalNotice}
      </p>
      <div className="mt-10 space-y-10">
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-xl font-semibold">{s.heading}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
