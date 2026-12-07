import Link from "next/link";
import { site } from "@/content/en";

// Original mark: two overlapping arcs forming an open "mind" loop.
export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 font-semibold tracking-[0.18em]" aria-label={`${site.name} home`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 text-accent">
        <circle cx="12" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="20" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" opacity="0.55" />
      </svg>
      <span className="text-sm">{site.name}</span>
    </Link>
  );
}
