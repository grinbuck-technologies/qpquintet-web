import Link from "next/link";
import { EntityLockup } from "@/components/EntityLockup";
import { ENTITIES, navLinks, routes } from "@/lib/site-config";

/**
 * Sticky site header: the Canada lockup, then the nav. Each destination
 * appears once; the primary link (Contact) is drawn as the filled button
 * rather than duplicated as both a link and a button.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div aria-hidden="true" className="bg-accent-gradient h-1" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href={routes.home} aria-label="Home">
          <EntityLockup entity={ENTITIES.canada} className="h-10 md:h-12" />
        </Link>

        <nav className="flex items-center gap-6 md:gap-9">
          {navLinks.map((link) =>
            link.primary ? (
              <Link
                key={link.href}
                href={link.href}
                className="bg-accent px-5 py-3 text-xs font-semibold uppercase tracking-widest text-paper transition-colors hover:bg-accent-deep"
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-widest text-ink-soft transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
