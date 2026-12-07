import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { Container, PageHeader } from "@/components/ui";
import { help } from "@/content/en";

export const metadata: Metadata = {
  title: "Help centre",
  description: "Answers to common questions about EVERMIND, memory, privacy and accounts.",
};

export default function HelpPage() {
  return (
    <>
      <PageHeader title={help.title} sub={help.sub} />
      <Container className="max-w-3xl">
        <FaqList />
      </Container>
    </>
  );
}
