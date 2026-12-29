import { Mail, MessageCircle, Globe } from "lucide-react";
import SplitText from "@/components/react-bits/SplitText/SplitText";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/lib/content";

const channels = [
  { href: `mailto:${site.email}`, icon: Mail, label: "Email", value: site.email, external: false },
  { href: site.whatsapp, icon: MessageCircle, label: "WhatsApp", value: "Send a message", external: true },
  { href: site.portfolioUrl, icon: Globe, label: "Personal portfolio", value: "zkrportfolio.vercel.app", external: true },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24 lg:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <p className="mb-7 flex items-center gap-3 text-[13px] text-muted">
              <span className="inline-block h-px w-8" style={{ backgroundColor: "rgb(var(--current))" }} aria-hidden />
              <span>Let&apos;s work together</span>
            </p>
            <div id="contact-heading">
              <SplitText
                tag="h2"
                text="Tell me what you're building."
                splitType="words"
                trigger="view"
                effect="rise"
                delay={55}
                duration={0.55}
                from={{ y: 20, opacity: 0.5 }}
                to={{ y: 0, opacity: 1 }}
                textAlign="left"
                className="text-[clamp(2.35rem,5vw,4.25rem)] leading-[1.02]"
              />
            </div>
            <Reveal className="mt-7 max-w-[42ch] text-[17px] leading-relaxed text-muted">
              Share a short description of the product, the problem it solves and your timeline. You&apos;ll hear back
              from me directly.
            </Reveal>

            <ul className="mt-10 border-t border-fg/15">
              {channels.map(({ href, icon: Icon, label, value, external }) => (
                <li key={label} className="border-b border-fg/15">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex min-h-16 items-center gap-4 py-3"
                  >
                    <Icon className="h-5 w-5 shrink-0" style={{ color: "rgb(var(--current))" }} aria-hidden />
                    <span>
                      <span className="t-mono block text-muted">{label}</span>
                      <span className="u-link text-[16px] font-medium">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Reveal direction="vertical">
              <div className="rounded-md border border-fg/15 bg-[rgb(var(--scrim)/0.12)] p-6 sm:p-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
