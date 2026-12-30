import type { Metadata } from "next";
import { ABOUT_STORY } from "./about-content";
import { CONTACT_INFO } from "./contact-content";
import { ROUTES } from "./content";

/** The card shown when a beeliv.co link is shared (WhatsApp, LinkedIn, X): 1200 x 630. */
export const SHARE_IMAGE = { url: "/images/share-image.png", width: 1200, height: 630, alt: "Beeliv Hospitality - Transforming hospitality through people, systems and service excellence." };

/**
 * Search and share metadata for the public site (beeliv.co).
 *
 * Every title and description comes from copy already on the site; nothing here is new marketing text.
 * No share image exists yet, so the cards are text-only ("summary") until Beeliv supplies one.
 */
export const SITE_URL = "https://beeliv.co";
export const SITE_NAME = "Beeliv Hospitality";
/** Title pattern for inner pages: "About Us - Beeliv Hospitality". */
export const TITLE_TEMPLATE = `%s - ${SITE_NAME}`;

/** Builds a page's title, description, canonical URL and share cards in one place. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** true for the home page, whose title leads with the brand and skips the template. */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : TITLE_TEMPLATE.replace("%s", title);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, url: path, title: fullTitle, description, images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [SHARE_IMAGE.url] },
  };
}

/** Pages listed in the sitemap. /request/sent (a thank-you screen) is left out on purpose. */
export const SITEMAP_PATHS = [ROUTES.home, ROUTES.about, ROUTES.business, ROUTES.training, ROUTES.contact, ROUTES.request] as const;

/** Organization + WebSite structured data, rendered once in the root layout. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/images/beeliv-logo-full-colour.png`,
        description: ABOUT_STORY.lead,
        address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
        telephone: CONTACT_INFO.phone.value,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped (Next.js JSON-LD guide). */
export const jsonLdString = (data: object): string => JSON.stringify(data).replace(/</g, "\\u003c");
