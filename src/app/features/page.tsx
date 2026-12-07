import type { Metadata } from "next";
import { Badge, Card, Container, PageHeader } from "@/components/ui";
import { features } from "@/content/en";

export const metadata: Metadata = {
  title: "Features",
  description: "AI assistant, personal AI memory, smart notes, daily planner, goals and more, in one private workspace.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHeader title={features.title} sub={features.sub} />
      <Container>
        <ul className="grid gap-5 sm:grid-cols-2">
          {features.items.map((f) => (
            <li key={f.title}>
              <Card className="h-full">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold">{f.title}</h2>
                  <Badge tone={f.status === "planned" ? "accent" : "neutral"}>
                    {f.status === "planned" ? features.statusPlanned : features.statusLater}
                  </Badge>
                </div>
                <p className="mt-3 leading-relaxed text-muted">{f.body}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
