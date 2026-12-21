import { BUSINESS, showcaseSrc, type Service } from "./business";
import { getDictionary } from "./i18n";
import { localePath, type Locale } from "./i18n/config";
import type { Guide } from "./long-form/types";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.floridagreenimprovements.com";

/** The homepage hero, which is also the LCP element. Keep the two in step. */
const HERO_IMAGE = "/atmosphere/hero-luxury.webp";

/**
 * JSON-LD. The old site carried ZERO structured data on all 15 pages
 * (baseline finding F-03) — which is precisely why a genuine 5.0 rating from
 * 44 reviews has never once appeared as stars in a Google result. The reviews
 * were always there; nothing ever told Google about them.
 */

export function businessSchema(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${SITE}/#business`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    url: locale === "es" ? `${SITE}/es` : SITE,
    telephone: BUSINESS.phone,
    /**
     * Must point at a file that EXISTS — this is the image Google uses for the
     * business rich result. It pointed at /atmosphere/hero-house-dusk.webp,
     * which was one of the six unreferenced files deleted in the Aug 12 image
     * audit; the audit resolved the route map but did not grep the schema, so
     * this reference survived and 404'd in production from that day.
     * Verified live before changing: 404. Now the homepage hero.
     */
    image: `${SITE}${HERO_IMAGE}`,
    priceRange: "$$-$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    areaServed: BUSINESS.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
    openingHoursSpecification: BUSINESS.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: t.licenseLabel,
      identifier: BUSINESS.license,
    },
    sameAs: [BUSINESS.social.instagram, BUSINESS.social.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.meta.catalogName,
      itemListElement: t.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: `${SITE}${localePath(locale, `/services/${s.slug}`)}` },
      })),
    },
  };
}

export function serviceSchema(service: Service, locale: Locale) {
  const url = `${SITE}${localePath(locale, `/services/${service.slug}`)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}/#service`,
    name: service.name,
    description: service.description,
    url,
    serviceType: service.name,
    image: `${SITE}${showcaseSrc(service)}`,
    provider: { "@id": `${SITE}/#business` },
    areaServed: BUSINESS.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
  };
}

/**
 * FAQPage, for the FAQ block on the homepage.
 *
 * Emitted only for questions that are actually rendered on the page — Google
 * treats FAQ markup with no visible counterpart as a manual-action offence,
 * and it is the same FAQS array either way, so the two cannot drift.
 *
 * No Review markup ships alongside it. Two of the three Google reviews are
 * shown as exact excerpts, and marking up a truncated quote as a full
 * `reviewBody` is the kind of thing that costs a site its rich results. No
 * AggregateRating either (removed Dec 2026): a hard-coded figure goes out of
 * date, and Google does not show star ratings a business publishes about itself.
 */
export function faqSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE}${localePath(locale, "/#faq")}`,
    mainEntity: getDictionary(locale).faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleSchema(guide: Guide, path: string, locale: Locale) {
  const url = `${SITE}${localePath(locale, path)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.heading,
    description: guide.description,
    inLanguage: locale === "es" ? "es-US" : "en-US",
    datePublished: guide.published,
    dateModified: guide.modified,
    mainEntityOfPage: url,
    image: `${SITE}/og.jpg`,
    author: { "@type": "Organization", "@id": `${SITE}/#business`, name: BUSINESS.name, url: SITE },
    publisher: { "@type": "Organization", "@id": `${SITE}/#business`, name: BUSINESS.name, url: SITE },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE}${t.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
