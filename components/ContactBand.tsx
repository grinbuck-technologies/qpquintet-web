import Link from "next/link";
import { routes } from "@/lib/site-config";

/** Closing call-to-action band in crimson, shown at the end of Home and About. */
export function ContactBand() {
  return (
    <section className="bg-accent-gradient relative overflow-hidden text-paper">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-20"
      >
        <path className="trade-route-dashed" d="M -40 330 Q 600 -60 1240 250" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path className="trade-route-dashed" d="M -40 380 Q 640 40 1240 330" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <div className="reveal relative mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-10 px-6 py-24 md:py-28">
        <div className="flex max-w-2xl flex-col gap-5">
          <p className="font-label text-xs font-bold uppercase tracking-[0.22em] text-accent-soft">Contact</p>
          <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight md:text-5xl">
            Let&apos;s open a corridor together.
          </h2>
          <p className="text-lg leading-relaxed text-accent-tint">
            If you represent a producer, distributor, investor or trade office in Canada or India,
            we want to talk cross-border commerce, not small talk.
          </p>
        </div>
        <Link
          href={routes.contact}
          className="bg-paper px-8 py-5 text-sm font-bold tracking-wide text-accent-deep transition-colors hover:bg-accent-tint"
        >
          Get in touch →
        </Link>
      </div>
    </section>
  );
}
