import { ENTITY, SITE } from "@/lib/portfolio";

const ORGANIZATION_ID = `${ENTITY.url}#organization`;
const WEBSITE_ID = `${ENTITY.url}#website`;

/**
 * The site-wide schema.org graph: one Organization and the WebSite it
 * publishes. Built only from SITE and ENTITY so it cannot drift from the
 * visible copy or the page metadata.
 */
export function entityGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: ENTITY.name,
        legalName: ENTITY.legalName,
        alternateName: [...ENTITY.alternateNames],
        url: ENTITY.url,
        description: SITE.mission,
        disambiguatingDescription: ENTITY.disambiguation,
        founder: { "@type": "Person", name: ENTITY.founder },
        sameAs: [...ENTITY.sameAs],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: ENTITY.legalName,
        url: ENTITY.url,
        description: SITE.mission,
        inLanguage: "en-US",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

/**
 * Serialized for an inline script. "<" is escaped so no value can close the
 * script element early.
 */
export function entityGraphJson(): string {
  return JSON.stringify(entityGraph()).replace(/</g, "\\u003c");
}
