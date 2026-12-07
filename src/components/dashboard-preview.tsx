import { home, preview } from "@/content/en";

// A static design preview of the dashboard. It is labelled as a concept and
// hidden from screen readers as decoration, with a text label in its place.
export function DashboardPreview() {
  return (
    <figure className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_30%,var(--accent-soft),transparent)]"
      />
      <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[180px_1fr]">
          <div className="hidden border-r border-line p-4 md:block">
            <ul className="space-y-1 text-sm">
              {preview.sidebar.map((item, i) => (
                <li key={item} className={`rounded-lg px-3 py-2 ${i === 0 ? "bg-accent-soft font-medium text-accent" : "text-muted"}`}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-display text-xl">{preview.greeting}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-line p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{preview.today}</p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {preview.tasks.map((t) => (
                    <li key={t.label} className="flex items-center gap-2.5">
                      <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${t.done ? "border-accent bg-accent" : "border-line"}`} />
                      <span className={t.done ? "text-muted line-through" : ""}>{t.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                <div className="rounded-xl border border-line p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">{preview.goals}</p>
                  <p className="mt-3 text-sm font-medium">{preview.goal}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-surface-2">
                    <div className="h-1.5 rounded-full bg-accent" style={{ width: `${preview.goalProgress}%` }} />
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-line p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">{preview.memory}</p>
                  <p className="text-sm font-medium text-accent">{preview.memoryCount}</p>
                </div>
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm text-muted">{preview.ask}</div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">{home.previewLabel}</figcaption>
    </figure>
  );
}
