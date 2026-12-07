import Link from "next/link";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className="mt-3 font-display text-3xl font-medium tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {body ? <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">{body}</p> : null}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors duration-200";
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-fg hover:bg-accent-hover"
      : "border border-line bg-surface text-fg hover:bg-surface-2";
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}

// A call to action for something that is not available yet. It is rendered
// as a non-interactive element with a visible note, never as a dead link.
export function SoonButton({ label, note }: { label: string; note: string }) {
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <span
        aria-disabled="true"
        className="inline-flex min-h-11 cursor-not-allowed items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg opacity-60"
      >
        {label}
      </span>
      <span className="pl-2 text-xs text-muted">{note}</span>
    </span>
  );
}

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "accent" }) {
  const styles = tone === "accent" ? "bg-accent-soft text-accent" : "bg-surface-2 text-muted";
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles}`}>{children}</span>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface p-6 ${className}`}>{children}</div>;
}

export function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <Container className="pb-10 pt-16 sm:pt-24">
      <h1 className="max-w-3xl font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl">{title}</h1>
      {sub ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted text-pretty">{sub}</p> : null}
    </Container>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={`h-5 w-5 shrink-0 ${className}`}>
      <path d="M5 10.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
