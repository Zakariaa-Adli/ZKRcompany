import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { faqs } from "@/lib/content";

/** Native <details>/<summary>: keyboard accessible and works without any JavaScript. */
export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="border-t border-fg/10 bg-surface/50">
      <Container className="py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <h2 id="faq-heading" className="text-[clamp(2.5rem,5vw,4rem)] leading-none lg:col-span-4">
            Common questions
          </h2>
          <div className="border-t border-fg/12 lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.question} className="group border-b border-fg/12">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <Plus className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden />
                </summary>
                <p className="max-w-[60ch] pb-6 text-[16px] leading-relaxed text-muted">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
