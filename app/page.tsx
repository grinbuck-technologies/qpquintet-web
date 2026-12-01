import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { EntityLockup } from "@/components/EntityLockup";
import { SectionHeading } from "@/components/SectionHeading";
import { TradeGlobe } from "@/components/TradeGlobe";
import { ENTITIES, routes, tradeFacts } from "@/lib/site-config";

/** In-page anchor for the positioning section, the hero's single call to action. */
const CORRIDOR_SECTION_ID = "corridor";

/** One of the two coordinated functions of the corridor. */
interface CorridorFunction {
  tag: string;
  heading: string;
  body: string;
}

const CORRIDOR_FUNCTIONS: CorridorFunction[] = [
  {
    tag: "Function 01 · Trade",
    heading: "Getting products to market",
    body: "Sourcing, quality assurance and logistics that move goods between producers and buyers on both sides.",
  },
  {
    tag: "Function 02 · Investment",
    heading: "Helping businesses scale across",
    body: "Capital and partnership structures that help promising businesses on either side scale into the other market.",
  },
];

/** A single capability column shown in the "Focus Areas" section. */
interface FocusArea {
  label: string;
  heading: string;
  body: string;
}

/** The two ends of QP Quintet's trade mandate: an active focus and the wider room to grow into. */
const FOCUS_AREAS: FocusArea[] = [
  {
    label: "Agri-Food & Commodities",
    heading: "Capability, not a category.",
    body: "Built to source across agri-food and commodities, wherever the trade economics between Canada and India favor movement. We are not locked into a single product line. Spices and masalas are our starting point, with retail relationships in Canada in development and the same sourcing discipline carried through as the category set expands.",
  },
  {
    label: "Natural Resources & Beyond",
    heading: "A wider mandate by design.",
    body: "The same infrastructure extends to natural resources and other categories as the corridor matures. Sourcing relationships, logistics, compliance and capital structuring are category-agnostic by design, built to extend rather than be rebuilt.",
  },
];

/** A wing summary in the leadership teaser. No photos here; portraits live on /about. */
interface WingSummary {
  index: string;
  name: string;
  cities: string;
  remit: string;
}

const WING_SUMMARIES: WingSummary[] = [
  {
    index: "01",
    name: "India Wing",
    cities: ENTITIES.india.basedIn,
    remit: "Operations, leadership, partnerships and story.",
  },
  {
    index: "02",
    name: "Canada Wing",
    cities: ENTITIES.canada.basedIn,
    remit: "Technical build-out, research and client acquisition.",
  },
];

/**
 * Homepage: hero with the geographic trade globe, facts band, positioning,
 * the two entities, focus areas, a photo-free leadership teaser, and the
 * contact band.
 */
export default function Home() {
  return (
    <>
      <section className="bg-hero-grid">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 md:min-h-[640px] md:grid-cols-2 md:py-20">
          <div className="flex flex-col gap-7">
            <p className="enter font-label flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">
              <span aria-hidden="true" className="h-0.5 w-7 bg-accent" />
              Canada ⇆ India · Trade &amp; Investment
            </p>
            <h1
              className="enter font-display text-5xl font-semibold leading-[1.02] tracking-tight lg:text-[64px]"
              style={{ animationDelay: "0.1s" }}
            >
              Building bridges between <span className="text-accent">economies.</span>
            </h1>
            <p className="enter max-w-xl text-lg leading-relaxed text-ink-soft" style={{ animationDelay: "0.2s" }}>
              QP Quintet is building the commercial channels, distribution infrastructure and capital
              pathways that will move goods and capital between Canada and India. We are engineering a
              trade corridor, from day one, to run both ways.
            </p>
            <a
              href={`#${CORRIDOR_SECTION_ID}`}
              className="enter self-start bg-accent px-7 py-4 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-accent-deep"
              style={{ animationDelay: "0.3s" }}
            >
              How the corridor works ↓
            </a>
          </div>
          <div className="enter mx-auto w-full max-w-xl" style={{ animationDelay: "0.25s" }}>
            <TradeGlobe />
          </div>
        </div>
      </section>

      <section className="bg-accent text-paper">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-6 font-mono text-xs uppercase tracking-[0.12em] md:grid-cols-4">
          {Object.values(tradeFacts).map((fact, i) => (
            <div key={fact.label} className={`py-6 ${i > 0 ? "md:border-l md:border-paper/25 md:pl-7" : ""}`}>
              <dt className="text-accent-soft">{fact.label}</dt>
              <dd className="mt-1">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id={CORRIDOR_SECTION_ID} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32">
        <div className="reveal grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <SectionHeading label="Positioning" title="A corridor, not a one-way channel." withRule />
          </div>
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-ink-soft md:col-span-7">
            <p>
              QP Quintet is a bidirectional trade and investment vehicle, not an importer or exporter
              alone. We are building the commercial relationships, distribution infrastructure and
              capital flow that will move goods and investment both ways across the Canada-India
              corridor, positioned to capitalize on the India-Canada Comprehensive Economic Partnership
              Agreement (CEPA) as it accelerates bilateral trade.
            </p>
            <p>Our first trade lines are in active development.</p>
          </div>
        </div>

        <div className="reveal mt-16 grid grid-cols-1 border border-line md:grid-cols-[1fr_96px_1fr]">
          {CORRIDOR_FUNCTIONS.map((fn, i) => (
            <div key={fn.tag} className={`flex flex-col gap-4 p-10 ${i === 1 ? "md:order-3" : ""}`}>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{fn.tag}</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{fn.heading}</h3>
              <p className="leading-relaxed text-ink-soft">{fn.body}</p>
            </div>
          ))}
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-4 bg-accent py-4 text-2xl text-paper md:order-2 md:flex-col md:gap-1 md:py-0"
          >
            <span>→</span>
            <span>←</span>
          </div>
        </div>
        <p className="reveal mt-6 font-mono text-xs uppercase tracking-[0.12em] text-ink-soft">
          Both functions are designed to run in either direction as the corridor matures.
        </p>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-24 md:py-32">
          <div className="reveal flex max-w-2xl flex-col gap-5">
            <SectionHeading label="Structure" title="One corridor. An entity on each end." />
            <p className="text-lg leading-relaxed text-ink-soft">
              The Canadian and Indian companies operate as the two ends of the same corridor, each on the
              ground in its own market.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {Object.values(ENTITIES).map((entity) => (
              <article
                key={entity.id}
                className="reveal lift flex flex-col gap-7 border border-line border-t-4 bg-paper p-8 md:p-11"
                style={{ borderTopColor: entity.palette.text }}
              >
                <EntityLockup entity={entity} className="h-14 md:h-16" />
                <dl className="grid grid-cols-2 border-t border-line pt-5 font-mono text-xs uppercase tracking-widest">
                  <div className="flex flex-col gap-1.5">
                    <dt className="text-ink-soft">Entity</dt>
                    <dd>{entity.country}</dd>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <dt className="text-ink-soft">Based in</dt>
                    <dd>{entity.basedIn}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-24 md:py-32">
        <div className="reveal max-w-2xl">
          <SectionHeading label="Focus Areas" title="Wherever the trade opportunity is strongest." />
        </div>
        <div className="grid grid-cols-1 border border-line md:grid-cols-2">
          {FOCUS_AREAS.map((area, i) => (
            <article
              key={area.label}
              className={`reveal flex flex-col gap-5 p-8 md:p-13 ${i === 0 ? "border-b border-line md:border-r md:border-b-0" : ""}`}
            >
              <span className={`font-wordmark text-6xl font-semibold leading-none ${i === 0 ? "text-accent" : "text-ink"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-mono text-xs uppercase tracking-[0.14em]">{area.label}</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{area.heading}</h3>
              <p className="leading-relaxed text-ink-soft">{area.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="reveal mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-24 md:grid-cols-2">
          <SectionHeading label="Leadership" title="Two teams, working across both countries." />
          <div className="flex flex-col gap-7">
            <div className="grid grid-cols-2 border-t-2 border-accent">
              {WING_SUMMARIES.map((wing, i) => (
                <div key={wing.name} className={`flex flex-col gap-2 pt-5 ${i === 0 ? "pr-6" : "border-l border-line pl-6"}`}>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                    {wing.index} · {wing.name}
                  </p>
                  <p className="text-xl font-semibold">{wing.cities}</p>
                  <p className="text-sm leading-relaxed text-ink-soft">{wing.remit}</p>
                </div>
              ))}
            </div>
            <Link href={routes.about} className="self-start font-semibold text-accent hover:text-accent-deep">
              Meet the team →
            </Link>
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
