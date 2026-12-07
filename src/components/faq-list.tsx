import { faqs } from "@/content/en";

// Native <details> keeps the FAQ keyboard- and screen-reader-accessible with no JavaScript.
export function FaqList() {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {faqs.map((item) => (
        <details key={item.q} className="group px-6 py-5">
          <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
            {item.q}
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M10 4v12M4 10h12" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
