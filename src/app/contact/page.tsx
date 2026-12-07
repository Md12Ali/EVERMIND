import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container, PageHeader } from "@/components/ui";
import { contact } from "@/content/en";

export const metadata: Metadata = {
  title: "Contact and support",
  description: "Get help with EVERMIND, read our privacy information and find answers to common questions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title={contact.title} sub={contact.sub} />
      <Container>
        <div className="grid gap-5 md:grid-cols-2">
          {contact.cards.map((c) => (
            <Card key={c.title}>
              <h2 className="text-lg font-semibold">{c.title}</h2>
              <p className="mt-2 text-muted">{c.body}</p>
              <Link href={c.href} className="mt-5 inline-block font-semibold text-accent underline-offset-4 hover:underline">
                {c.link} →
              </Link>
            </Card>
          ))}
        </div>
        <p className="mt-10 max-w-2xl rounded-2xl border border-dashed border-line p-6 text-muted">{contact.formNote}</p>
      </Container>
    </>
  );
}
