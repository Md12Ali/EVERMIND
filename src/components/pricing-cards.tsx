import { pricing } from "@/content/en";
import { Badge, CheckIcon } from "./ui";

export function PricingCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {pricing.plans.map((plan) => (
        <article
          key={plan.id}
          aria-labelledby={`plan-${plan.id}`}
          className={`flex flex-col rounded-2xl border bg-surface p-7 ${plan.highlighted ? "border-accent shadow-[0_20px_60px_-30px_var(--accent)]" : "border-line"}`}
        >
          <div className="flex items-center justify-between gap-2">
            <h3 id={`plan-${plan.id}`} className="text-lg font-semibold">
              {plan.name}
            </h3>
            {plan.highlighted ? <Badge tone="accent">{pricing.popular}</Badge> : null}
            {plan.soon ? <Badge>{pricing.soon}</Badge> : null}
          </div>
          <p className="mt-2 text-sm text-muted">{plan.blurb}</p>
          <p className="mt-6 flex items-baseline gap-1">
            <span className="font-display text-4xl font-medium">{plan.price}</span>
            <span className="text-sm text-muted">{plan.period}</span>
          </p>
          <ul className="mt-6 flex-1 space-y-3 text-sm">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-2.5">
                <CheckIcon className="text-accent" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <p
            aria-disabled="true"
            className="mt-8 inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-full border border-line text-sm font-semibold text-muted"
          >
            {pricing.cta}
          </p>
        </article>
      ))}
    </div>
  );
}
