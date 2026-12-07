import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";
import { howItWorks } from "@/content/en";

export const metadata: Metadata = {
  title: "How it works",
  description: "From your first question to a workspace that knows what matters to you, in seven steps.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader title={howItWorks.title} sub={howItWorks.sub} />
      <Container className="max-w-3xl">
        <ol className="relative space-y-4 border-l border-line pl-8">
          {howItWorks.steps.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-line bg-surface p-6">
              <span
                aria-hidden="true"
                className="absolute -left-[3.05rem] top-6 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg text-sm font-semibold text-accent"
              >
                {i + 1}
              </span>
              <h2 className="font-semibold">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h2>
              <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
