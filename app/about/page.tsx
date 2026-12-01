import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/site-config";
import { AboutTeams } from "./AboutTeams";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name}, a Canada-India trade and investment company connecting businesses across both countries.`,
};

/** About page: hero intro, the India and Canada wing sections, then the contact band. */
export default function AboutPage() {
  return (
    <>
      <PageHero
        label="Leadership"
        title="About our team."
        intro="QP Quintet is a Canada-India trade and investment company, run by two teams working across both countries: one in India, one in Canada."
      />
      <AboutTeams />
      <ContactBand />
    </>
  );
}
