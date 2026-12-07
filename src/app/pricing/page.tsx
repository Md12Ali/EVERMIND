import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { PricingCards } from "@/components/pricing-cards";
import { Container, PageHeader } from "@/components/ui";
import { home, pricing } from "@/content/en";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Start free. Plus from £4.99 a month. Experimental pricing, subject to change before launch.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader title={pricing.title} sub={pricing.sub} />
      <Container>
        <PricingCards />
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted">{pricing.billingNote}</p>
      </Container>
      <Container className="mt-20 max-w-3xl">
        <h2 className="mb-8 text-center font-display text-3xl font-medium">{home.faqTitle}</h2>
        <FaqList />
      </Container>
    </>
  );
}
