interface SectionHeadingProps {
  label: string;
  title: string;
  /** Draws the short red rule under the title as it scrolls into view. */
  withRule?: boolean;
}

/** Section heading: a crimson eyebrow label above the display title. */
export function SectionHeading({ label, title, withRule = false }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-5">
      <p className="font-label text-xs font-bold uppercase tracking-[0.22em] text-accent">{label}</p>
      <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight md:text-5xl">
        {title}
      </h2>
      {withRule && <div aria-hidden="true" className="reveal-rule h-[3px] w-18 bg-accent" />}
    </div>
  );
}
