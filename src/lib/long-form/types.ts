/**
 * Long-form page copy, kept as plain data so both languages share one shape.
 *
 * Strings accept two inline marks, rendered by components/long-form.tsx:
 *   **bold**  and  [link text](/path or https://...)
 * Internal links are written as the English, locale-free path.
 */
export type Block = { p: string } | { h3: string } | { ul: string[] };

export type Section = { id: string; heading: string; blocks: Block[] };

export type LongForm = {
  sections: Section[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
};

export type Guide = LongForm & {
  slug: string;
  /** Breadcrumb label. */
  name: string;
  title: string;
  description: string;
  heading: string;
  lead: string[];
  reviewed: string;
  /** ISO dates for the Article markup. Update `modified` with `reviewed`. */
  published: string;
  modified: string;
};
