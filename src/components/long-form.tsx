import { Fragment } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { LongForm, Section } from "@/lib/long-form/types";

const LINK =
  "text-ink underline decoration-brand-yellow decoration-2 underline-offset-4 transition-colors hover:text-brand-yellow";

/** Renders the two inline marks allowed in long-form copy: **bold** and [text](href). */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return <Fragment key={i}>{part}</Fragment>;
    const [, label, href] = link;
    return href.startsWith("/") ? (
      <Link key={i} href={localePath(locale, href)} className={LINK}>
        {label}
      </Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener" className={LINK}>
        {label}
      </a>
    );
  });
}

export function LongFormSection({ section, locale }: { section: Section; locale: Locale }) {
  return (
    <section id={section.id} className="scroll-mt-28 border-t border-line/40">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
          <Reveal>
            <h2 className="max-w-[18ch] text-[clamp(1.5rem,3vw,2.25rem)] text-ink">{section.heading}</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex max-w-[66ch] flex-col gap-5 text-[16px] leading-[1.7] text-mute md:text-[17px]">
              {section.blocks.map((block, i) => {
                if ("h3" in block) {
                  return (
                    <h3 key={i} className="mt-4 text-[clamp(1.125rem,1.9vw,1.375rem)] text-ink">
                      {block.h3}
                    </h3>
                  );
                }
                if ("ul" in block) {
                  return (
                    <ul key={i} className="flex list-disc flex-col gap-2.5 pl-5 marker:text-brand-yellow">
                      {block.ul.map((item) => (
                        <li key={item}>
                          <RichText text={item} locale={locale} />
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i}>
                    <RichText text={block.p} locale={locale} />
                  </p>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/**
 * Same <details> pattern as components/faq.tsx, with the page's own questions.
 * No FAQPage markup: Google stopped showing FAQ rich results in May 2026.
 */
export function LongFormFaq({ content, locale }: { content: LongForm; locale: Locale }) {
  return (
    <section id="questions" className="scroll-mt-28 border-t border-line/40">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
          <Reveal>
            <h2 className="max-w-[18ch] text-[clamp(1.5rem,3vw,2.25rem)] text-ink">{content.faqHeading}</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="border-t border-line">
              {content.faqs.map((faq) => (
                <details key={faq.q} className="faq-item group border-b border-line">
                  <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 md:py-6">
                    <h3 className="max-w-[46ch] text-[clamp(1.0625rem,1.7vw,1.25rem)] leading-[1.2] text-ink transition-colors group-hover:text-brand-yellow group-open:text-ink">
                      {faq.q}
                    </h3>
                    <span
                      aria-hidden
                      className="faq-icon surface-sm mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-line text-mute transition-[transform,color,border-color] duration-300 group-hover:border-ink group-hover:text-ink"
                    >
                      <Plus size={14} strokeWidth={1.5} />
                    </span>
                  </summary>
                  <p className="max-w-[62ch] pb-7 pr-10 text-[15px] leading-relaxed text-mute md:text-[16px]">
                    <RichText text={faq.a} locale={locale} />
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
