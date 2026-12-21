import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Star } from "lucide-react";
import { SiteNav, CallBar } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { QuotePopup } from "@/components/quote-popup";
import { BUSINESS, SERVICES, showcaseSrc } from "@/lib/business";
import { getDictionary } from "@/lib/i18n";
import { alternatesFor, localePath, type Locale } from "@/lib/i18n/config";
import { LongFormFaq, LongFormSection } from "@/components/long-form";
import { getServiceLongForm } from "@/lib/long-form";
import { ogImage } from "@/views/root-document";
import { serviceSchema, breadcrumbSchema, JsonLd } from "@/lib/schema";

export function serviceParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

const find = (locale: Locale, slug: string) =>
  getDictionary(locale).services.find((s) => s.slug === slug);

export function serviceMetadata(locale: Locale, slug: string): Metadata {
  const service = find(locale, slug);
  if (!service) return {};
  const path = `/services/${service.slug}`;
  return {
    title: service.title,
    description: service.description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      title: service.title,
      description: service.description,
      url: localePath(locale, path),
      type: "website",
      locale: getDictionary(locale).meta.ogLocale,
      // Not inherited — declaring this block at all discards the root's.
      images: [ogImage(locale)],
    },
  };
}

export function ServicePage({ locale, slug }: { locale: Locale; slug: string }) {
  const t = getDictionary(locale);
  const SERVICES_T = t.services;
  const service = find(locale, slug);
  if (!service) notFound();
  const longForm = getServiceLongForm(locale, service.slug);
  const contactHref = localePath(locale, "/contact");

  /* Siblings in the same category first. Someone reading about pergolas is far
     more likely to want turf than to want impact windows, and the internal
     links Google reads should say so. Padded from the rest of the catalogue so
     the block is never short. */
  const rest = SERVICES_T.filter((s) => s.slug !== service.slug);
  const picked = [
    ...rest.filter((s) => s.category === service.category),
    ...rest.filter((s) => s.category !== service.category),
  ].slice(0, 4);
  /* Impact Windows & Doors always goes last, wherever it appears (client,
     2026-11-19). Sibling-first ordering would otherwise put it mid-list on
     the indoor pages. */
  const LAST = "windows-and-doors";
  const others = [...picked.filter((s) => s.slug !== LAST), ...picked.filter((s) => s.slug === LAST)];

  return (
    <>
      <JsonLd data={serviceSchema(service, locale)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: t.home_, path: localePath(locale, "/") },
          { name: service.name, path: localePath(locale, `/services/${service.slug}`) },
        ])}
      />
      <SiteNav />

      <main id="main">
        {/* ── HERO — his own image, migrated in its existing context ── */}
        <section className="relative flex min-h-[68svh] items-end overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={service.hero}
              alt={t.imageAlt[service.hero] ?? ""}
              fill
              priority
              sizes="100vw"
              quality={74}
              className={`object-cover ${service.heroPosition ?? ""} opacity-[1] [filter:saturate(1.04)_contrast(1.03)]`}
            />
            <div className="hero-wash-compact hero-wash-light" />
            <div className="absolute inset-0 bg-[radial-gradient(100%_75%_at_82%_18%,rgba(39,107,74,.13),transparent_66%)] mix-blend-multiply" />
          </div>

          <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-16 pt-40 md:px-10 md:pb-24">
            <nav aria-label="Breadcrumb" className="mb-7">
                <ol className="flex items-center gap-3 font-data text-[12px] uppercase tracking-[0.1em] text-ink">
                  <li>
                    <Link href={localePath(locale, "/")} className="transition-colors hover:text-ink">{t.home_}</Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li className="text-ink">{service.name}</li>
                </ol>
              </nav>
            
            <h1
              className={`${service.heading ? "max-w-[22ch] text-[clamp(2rem,5.4vw,4.25rem)]" : "max-w-[16ch] text-[clamp(2.25rem,7vw,5.5rem)]"} text-ink`}
            >
              {service.heading ?? service.name}
            </h1>
          </div>
        </section>

        {/* ── INTRO ──────────────────────────────────────────────── */}
        <section className="mx-auto max-w-[1400px] px-6 py-14 md:px-10 md:py-20">
          <div className="grid gap-14 md:grid-cols-[132px_1fr]">
            <Reveal>
              <p className="u-data md:pt-2">{t.service.overview}</p>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-[60ch] text-[19px] leading-[1.7] text-ink-2 md:text-[21px]">
                {service.intro}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Licensed aspirational photography. Deliberately carries no
             caption or alt text implying it is a completed client project. ── */}
        <section className="border-t border-line/40">
          <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10 md:py-16">
            <Reveal>
              <figure className="grid gap-8 md:grid-cols-[132px_1fr] md:gap-14">
                <figcaption className="u-data md:pt-2">{service.name}</figcaption>
                <div className="surface relative aspect-[16/10] w-full overflow-hidden border border-line/60">
                  <Image
                    src={showcaseSrc(service)}
                    alt={t.imageAlt[showcaseSrc(service)] ?? ""}
                    fill
                    sizes="(max-width: 768px) 100vw, 900px"
                    quality={82}
                    className="object-cover [filter:saturate(.9)_contrast(1.04)]"
                  />
                </div>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* ── POINTS ─────────────────────────────────────────────── */}
        <section className="border-t border-line/40">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
            <Reveal>
              <p className="u-data mb-14">{t.service.detail}</p>
            </Reveal>
            <div className="grid gap-14 md:grid-cols-3 md:gap-12">
              {service.points.map((p, i) => (
                <Reveal key={p.title} delay={i * 140}>
                  <div className="group border-t border-line pt-7 transition-colors duration-300 hover:border-brand-yellow">
                    <p className="font-data text-[12px] uppercase tracking-[0.08em] text-brand-yellow transition-colors duration-300">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-5 text-[clamp(1.375rem,2.4vw,1.875rem)] text-ink">{p.title}</h2>
                    <p className="mt-5 max-w-[40ch] text-[15px] leading-relaxed text-mute md:text-[16px]">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── LONG FORM ── only on the services that have it (src/lib/long-form) ── */}
        {longForm ? (
          <>
            {longForm.sections.map((s) => (
              <LongFormSection key={s.id} section={s} locale={locale} />
            ))}
            <LongFormFaq content={longForm} locale={locale} />
          </>
        ) : null}

        {/* ── CTA ────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-t border-line/40">
          <div className="absolute inset-0">
            <Image
              src="/atmosphere/service-cta.webp"
              alt=""
              fill
              sizes="100vw"
              quality={45}
              className="object-cover opacity-[0.85]"
            />
          </div>
          <div className="relative mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
            {/* Translucent panel, matching the homepage free-estimate block.
                The photograph behind this runs at 85% and the charcoal copy was
                sitting straight on it. */}
            <div className="grid gap-12 surface bg-ground/20 px-6 py-12 backdrop-blur-[3px] md:grid-cols-[1fr_auto] md:items-end md:px-12 md:py-14">
              <Reveal>
                <p className="u-data mb-6">{t.service.freeEstimate}</p>
                <h2 className="max-w-[18ch] text-[clamp(1.875rem,5vw,3.75rem)] text-ink">
                  {t.service.cta((service.ctaName ?? service.name).toLowerCase())}
                </h2>
                <p className="mt-7 flex items-center gap-2 font-data text-[12px] uppercase tracking-[0.1em] text-mute">
                  <Star size={12} strokeWidth={0} fill="currentColor" className="text-brand-yellow" aria-hidden />
                  {BUSINESS.rating.value.toFixed(1)} · {BUSINESS.rating.count} {t.googleReviews} ·
                  {t.license} {BUSINESS.license}
                </p>
              </Reveal>
              <Reveal delay={160}>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href={contactHref}
                    className="btn btn-amber"
                  >
                    {t.requestQuote}
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="btn btn-ghost btn-tel"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── OTHER SERVICES ─────────────────────────────────────── */}
        <section className="border-t border-line/40">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-28">
            <Reveal>
              <p className="u-data mb-10">{t.service.also}</p>
            </Reveal>
            <ul>
              {others.map((s, i) => (
                <Reveal as="li" key={s.slug} delay={i * 80}>
                  <Link
                    href={localePath(locale, `/services/${s.slug}`)}
                    className="group flex items-center justify-between gap-6 border-b border-line/40 py-6"
                  >
                    <span className="text-[clamp(1.25rem,2.6vw,1.875rem)] font-display uppercase text-ink transition-colors group-hover:text-brand-yellow">
                      {s.name}
                    </span>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.25}
                      aria-hidden
                      className="shrink-0 text-mute transition-all group-hover:translate-x-1 group-hover:text-brand-yellow"
                    />
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <CallBar />
      <QuotePopup />
    </>
  );
}
