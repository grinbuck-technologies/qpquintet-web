import type { ReactNode } from "react";

interface PageHeroProps {
  label: string;
  title: string;
  intro?: ReactNode;
}

/** Shared top-of-page hero for inner pages: eyebrow, large title, optional intro, on the faint red grid. */
export function PageHero({ label, title, intro }: PageHeroProps) {
  return (
    <section className="bg-hero-grid border-b border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <p className="enter font-label flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">
          <span aria-hidden="true" className="h-0.5 w-7 bg-accent" />
          {label}
        </p>
        <h1
          className="enter font-display max-w-4xl text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl"
          style={{ animationDelay: "0.1s" }}
        >
          {title}
        </h1>
        {intro && (
          <p className="enter max-w-2xl text-lg leading-relaxed text-ink-soft" style={{ animationDelay: "0.2s" }}>
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
