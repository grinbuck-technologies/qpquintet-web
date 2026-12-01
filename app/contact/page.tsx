import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} about trade, investment, or partnership.`,
};

const ASIDE_LABEL_CLASSES = "font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-soft";

/** Contact page: the working contact form beside a crimson panel with the direct email and positioning. */
export default function ContactPage() {
  return (
    <>
      <PageHero label="Contact" title="Let's talk cross-border commerce." />
      <section className="mx-auto grid max-w-6xl grid-cols-1 px-6 pt-16 pb-24 md:grid-cols-[2fr_1fr] md:pb-32">
        <ContactForm />
        <aside className="flex flex-col gap-8 bg-accent p-8 text-paper md:p-10">
          <p className="leading-relaxed text-accent-tint">
            If you represent a producer, distributor, investor or trade office in Canada or India, we
            want to hear from you. Tell us a bit about what you&apos;re working on.
          </p>
          <div className="flex flex-col gap-3 border-t border-paper/30 pt-6">
            <p className={ASIDE_LABEL_CLASSES}>Direct</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className="text-xl font-semibold text-paper hover:underline">
              {siteConfig.contactEmail}
            </a>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-soft">
              {siteConfig.headOfficeLocation}
            </p>
          </div>
          <div className="flex flex-col gap-3 border-t border-paper/30 pt-6">
            <p className={ASIDE_LABEL_CLASSES}>Positioning</p>
            <p className="text-sm leading-relaxed text-accent-tint">
              QP Quintet is building the trade and investment corridor between Canada and India:
              sourcing, distribution and capital infrastructure designed to move across categories as
              opportunity leads.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
