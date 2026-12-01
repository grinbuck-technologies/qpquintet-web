import Link from "next/link";
import { EntityLockup } from "@/components/EntityLockup";
import { ENTITIES, navLinks, routes, siteConfig, tradeFacts } from "@/lib/site-config";

const COLUMN_HEADING_CLASSES = "font-mono text-[11px] uppercase tracking-[0.16em] text-ink";
const FOOTER_LINK_CLASSES = "text-ink-soft transition-colors hover:text-accent";

/** Site-wide footer: both entity lockups, site links, head office, and the red copyright strip. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper text-sm text-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-12 px-6 py-16 md:flex-row">
        <div className="flex flex-col gap-5">
          {Object.values(ENTITIES).map((entity) => (
            <EntityLockup key={entity.id} entity={entity} className="h-11" />
          ))}
        </div>

        <div className="flex flex-wrap gap-16">
          <div className="flex flex-col gap-3">
            <p className={COLUMN_HEADING_CLASSES}>Company</p>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={FOOTER_LINK_CLASSES}>
                {link.label}
              </Link>
            ))}
            <Link href={routes.bulkOrder} className={FOOTER_LINK_CLASSES}>
              Bulk ordering · coming soon
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <p className={COLUMN_HEADING_CLASSES}>Head office</p>
            <p>{siteConfig.headOfficeLocation}</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className="text-accent hover:text-accent-deep">
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>
      </div>

      <div className="bg-accent text-paper">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-6 py-4 font-mono text-xs tracking-wider">
          <span>
            &copy; {year} {siteConfig.name}
          </span>
          <span className="uppercase">
            {tradeFacts.corridor.label} · {tradeFacts.corridor.value}
          </span>
        </div>
      </div>
    </footer>
  );
}
