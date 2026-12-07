import { ButtonLink, Container } from "@/components/ui";
import { notFound } from "@/content/en";

export default function NotFound() {
  return (
    <Container className="max-w-xl py-32 text-center">
      <p className="font-display text-6xl text-accent">404</p>
      <h1 className="mt-4 font-display text-3xl font-medium">{notFound.title}</h1>
      <p className="mt-3 text-muted">{notFound.body}</p>
      <div className="mt-8">
        <ButtonLink href="/">{notFound.home}</ButtonLink>
      </div>
    </Container>
  );
}
