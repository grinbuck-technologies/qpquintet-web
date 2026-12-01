import type { Metadata } from "next";
import Link from "next/link";
import { ComingSoonPage } from "@/components/ComingSoonPage";
import { routes, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Bulk Order",
  description: `Direct bulk ordering from ${siteConfig.name} is in development.`,
};

/** Bulk order page: coming-soon hero until direct ordering launches. */
export default function BulkOrderPage() {
  return (
    <ComingSoonPage
      title="Bulk Order"
      intro="Direct bulk ordering for businesses is part of our initial trade-line build-out. It's in development now. Get in touch and we'll notify you as soon as it's live."
    >
      <Link href={routes.contact} className="bg-paper px-7 py-4 text-sm font-bold tracking-wide text-accent-deep hover:bg-accent-tint">
        Get in touch
      </Link>
      <Link href={routes.home} className="border border-paper/60 px-7 py-4 text-sm font-semibold tracking-wide text-paper hover:bg-paper/10">
        Back to home
      </Link>
    </ComingSoonPage>
  );
}
