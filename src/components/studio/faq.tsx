import { Plus } from "lucide-react";
import { faqs } from "@/lib/data/faq";

/** Common questions, opened one at a time. */
export function StudioFaq() {
  return (
    <section className="px-3 py-20 sm:px-5 sm:py-28">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="inline-flex rounded-full border border-border px-4 py-1.5 text-sm font-medium">Questions</span>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] text-foreground">
            Good to know
          </h2>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.question} className="faq group rounded-2xl bg-white px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground">
                {f.question}
                <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
