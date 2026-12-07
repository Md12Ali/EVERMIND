import Link from "next/link";
import { footer, site } from "@/content/en";
import { legalDocs } from "@/content/legal";
import { Logo } from "./logo";

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-muted transition-colors hover:text-fg">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const legalLinks = legalDocs.map((d) => ({ href: `/legal/${d.slug}/`, label: d.title }));
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{site.tagline}</p>
        </div>
        <Column title={footer.product} links={footer.productLinks} />
        <Column title={footer.company} links={footer.companyLinks} />
        <Column title={footer.legal} links={legalLinks} />
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}. {footer.rights}
          </p>
          <p>{footer.draftNote}</p>
        </div>
      </div>
    </footer>
  );
}
