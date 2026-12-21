import type { Locale } from "@/lib/i18n/config";
import * as en from "./en";
import * as es from "./es";

export const getServiceLongForm = (locale: Locale, slug: string) =>
  (locale === "es" ? es : en).serviceLongForm[slug];

export const getPermitsGuide = (locale: Locale) => (locale === "es" ? es : en).permitsGuide;

export const PERMITS_GUIDE_PATH = `/guides/${en.permitsGuide.slug}`;
