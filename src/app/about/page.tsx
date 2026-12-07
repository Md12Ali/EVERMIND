import type { Metadata } from "next";
import { Container, Eyebrow, PageHeader } from "@/components/ui";
import { about } from "@/content/en";

export const metadata: Metadata = {
  title: "About",
  description: "Our mission: help people think clearly, organise their knowledge and use their time well through private, accessible AI.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title={about.title} />
      <Container className="max-w-3xl">
        <Eyebrow>{about.missionLabel}</Eyebrow>
        <blockquote className="mt-4 font-display text-2xl leading-snug text-balance sm:text-3xl">“{about.mission}”</blockquote>
        <div className="mt-12 space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <h2 className="mt-16 font-display text-2xl font-medium">{about.valuesTitle}</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          {about.values.map((v) => (
            <div key={v.title} className="border-t border-line pt-5">
              <dt className="font-semibold">{v.title}</dt>
              <dd className="mt-1 text-muted">{v.body}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </>
  );
}
