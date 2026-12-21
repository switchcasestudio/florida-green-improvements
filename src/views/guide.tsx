import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav, CallBar } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { LongFormFaq, LongFormSection } from "@/components/long-form";
import { BUSINESS } from "@/lib/business";
import { getDictionary } from "@/lib/i18n";
import { alternatesFor, localePath, type Locale } from "@/lib/i18n/config";
import { getPermitsGuide, PERMITS_GUIDE_PATH } from "@/lib/long-form";
import { articleSchema, breadcrumbSchema, JsonLd } from "@/lib/schema";
import { ogImage } from "@/views/root-document";

export function permitsGuideMetadata(locale: Locale): Metadata {
  const guide = getPermitsGuide(locale);
  return {
    title: guide.title,
    description: guide.description,
    alternates: alternatesFor(locale, PERMITS_GUIDE_PATH),
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: localePath(locale, PERMITS_GUIDE_PATH),
      type: "article",
      locale: getDictionary(locale).meta.ogLocale,
      images: [ogImage(locale)],
    },
  };
}

export function PermitsGuidePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const guide = getPermitsGuide(locale);
  return (
    <>
      <JsonLd data={articleSchema(guide, PERMITS_GUIDE_PATH, locale)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: t.home_, path: localePath(locale, "/") },
          { name: guide.name, path: localePath(locale, PERMITS_GUIDE_PATH) },
        ])}
      />
      <SiteNav />

      <main id="main">
        <header className="mx-auto max-w-[1400px] px-6 pb-14 pt-40 md:px-10 md:pb-20 md:pt-48">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-3 font-data text-[12px] uppercase tracking-[0.1em] text-ink">
              <li>
                <Link href={localePath(locale, "/")}>{t.home_}</Link>
              </li>
              <li aria-hidden>/</li>
              <li>{guide.name}</li>
            </ol>
          </nav>
          <h1 className="max-w-[26ch] text-[clamp(1.875rem,4.6vw,3.75rem)] text-ink">{guide.heading}</h1>
          <div className="mt-8 flex max-w-[66ch] flex-col gap-5 text-[17px] leading-[1.7] text-ink-2 md:text-[19px]">
            {guide.lead.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="u-data mt-8">{guide.reviewed}</p>
          <ul className="mt-10 flex max-w-[66ch] flex-col gap-2 border-l-2 border-amber pl-5">
            {guide.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block py-1 text-[16px] text-ink transition-colors hover:text-brand-yellow">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </header>

        {guide.sections.map((s) => (
          <LongFormSection key={s.id} section={s} locale={locale} />
        ))}
        <LongFormFaq content={guide} locale={locale} />

        <section className="border-t border-line/40">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
            <h2 className="max-w-[20ch] text-[clamp(1.75rem,4.4vw,3.25rem)] text-ink">{t.contactPage.heading}</h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={localePath(locale, "/contact")} className="btn btn-amber">
                {t.requestQuote}
              </Link>
              <a href={BUSINESS.phoneHref} className="btn btn-ghost btn-tel">
                {BUSINESS.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <CallBar />
    </>
  );
}
