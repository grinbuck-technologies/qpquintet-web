import type { ReactNode } from "react";

interface ComingSoonPageProps {
  title: string;
  intro: string;
  /** Links shown under the intro, e.g. a contact button and a way back home. */
  children?: ReactNode;
}

/** Full-width crimson hero for routes whose feature is still in development. */
export function ComingSoonPage({ title, intro, children }: ComingSoonPageProps) {
  return (
    <section className="bg-accent-gradient relative overflow-hidden text-paper">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-20"
      >
        <path className="trade-route-dashed" d="M -40 520 Q 600 40 1240 460" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path className="trade-route-dashed" d="M -40 560 Q 620 140 1240 520" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7 px-6 py-28 text-center md:py-36">
        <span className="enter border border-paper/60 px-4 py-2 font-mono text-xs tracking-[0.2em]">COMING SOON</span>
        <h1 className="enter font-display text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl" style={{ animationDelay: "0.1s" }}>
          {title}
        </h1>
        <p className="enter max-w-xl text-lg leading-relaxed text-accent-tint" style={{ animationDelay: "0.2s" }}>
          {intro}
        </p>
        {children && (
          <div className="enter flex flex-wrap justify-center gap-4" style={{ animationDelay: "0.3s" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
