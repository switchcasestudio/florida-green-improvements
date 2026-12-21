/**
 * SINGLE SOURCE OF TRUTH — business facts + service catalogue.
 *
 * Everything downstream reads from here: navigation, routes, sitemap.xml,
 * JSON-LD, footer, and the contact form. Cutting or renaming a service is a
 * one-line edit in this file (see Q-01 in the project log).
 *
 * Facts verified 2026-08-10 against the live site, Google Business Profile,
 * and Florida Sunbiz. Per agreement §1.2 we do not fact-check the client's
 * details — these are carried over as published, not independently confirmed.
 */

export const BUSINESS = {
  name: "Florida Green Improvements",
  legalName: "Florida Green Improvements, LLC",
  tagline: "Unlock the door to your dream home",
  license: "CGC1529180",
  licenseLabel: "Florida Certified General Contractor",

  phone: "(786) 238-1213",
  phoneHref: "tel:+17862381213",
  whatsappHref: "https://wa.me/17862381213",

  address: {
    street: "1590 NE 162nd St, Suite 600",
    locality: "North Miami Beach",
    region: "FL",
    postalCode: "33162",
    country: "US",
  },
  /** Google Business Profile coordinates for North Miami Beach 33162. */
  geo: { latitude: 25.9287, longitude: -80.1637 },

  areaServed: ["Miami-Dade County", "Broward County", "Palm Beach County", "North Miami Beach", "Miami", "Aventura"],

  rating: { value: 4.6, count: 50, source: "Google" },

  social: {
    instagram: "https://www.instagram.com/florida_green_improvements/",
    facebook: "https://www.facebook.com/61559352603753",
  },

  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  ],
} as const;

/**
 * Categories follow the wording a homeowner actually uses, not the trade's.
 * "Impact glazing" was cut everywhere at the client's request (revision round
 * 2026-08-13): it is called Impact Windows & Doors.
 *
 * Back to two groups at the 2026-08-19 revision. The third — Storm Protection —
 * held exactly two rows, and the client asked for the standalone Hurricane
 * Protection page to go and for Impact Windows & Doors to sit under Indoor.
 * That emptied the group, so the group went with it. Storm wording survives
 * inside the windows page and the general copy, where it earns its keep as
 * search language without claiming to be a separate thing you can buy.
 */
export type CategoryId = "indoor" | "outdoor";

export type Service = {
  slug: string;
  name: string;
  /** The <h1>, when it should say more than the nav label. Defaults to `name`. */
  heading?: string;
  /** <title> — kept under 60 chars where possible. */
  title: string;
  /** meta description — 140-160 chars. NONE of these existed before. */
  description: string;
  /** Short line used on cards and in nav. */
  summary: string;
  /** Lead paragraph, reformatted from his existing page copy. */
  intro: string;
  points: { title: string; body: string }[];
  /**
   * Full-bleed hero ground. Unsplash atmosphere ONLY — never captioned or
   * implied to be his work. His own photography is 342–1050px wide, which
   * looks soft stretched across a 1440px+ hero, so it appears instead as an
   * inset plate below, at a size where it is genuinely sharp. See IMG-01.
   */
  hero: string;
  /** Tailwind object-position for the hero, when the centre crop loses the subject on phones. */
  heroPosition?: string;
  /** Inset plate + hover photograph. Defaults to /showcase/<slug>.webp. */
  showcase?: string;
  /**
   * The name as it reads inside "your ___ project" on the service CTA. Only
   * needed where the plural nav label is ungrammatical there — "your pools
   * project". Everything else falls back to `name`.
   */
  ctaName?: string;
  category: CategoryId;
  /** Old WordPress path, for the 301 map. Absent on pages that never existed. */
  legacyPath?: string;
};

/**
 * A group name must be a DIFFERENT KIND OF WORD from the things inside it.
 *
 * The first cut of this failed that test and the client caught it immediately:
 * "Impact Windows & Hurricane Protection" contained *Impact Windows & Doors*
 * and *Hurricane Protection*. The heading was its own children pasted
 * together, so it carried no information, and no amount of type sizing was
 * going to rescue it — a label that says nothing new reads as another list
 * item however you set it.
 *
 * Two words, one line, and a genuine parent term. Every label is short enough
 * that it never wraps, which is what let the type hierarchy be fixed at all.
 */
export const CATEGORIES: {
  id: CategoryId;
  label: string;
  /** Row meta, shown small and tracked. Never longer than the label. */
  short: string;
  anchor: string;
  blurb: string;
}[] = [
  {
    id: "indoor",
    label: "Indoor Renovation",
    short: "Indoor",
    anchor: "indoor",
    blurb:
      "Kitchens, bathrooms, whole-home improvement and doors, room by room, under one contract.",
  },
  {
    id: "outdoor",
    label: "Outdoor Renovation",
    short: "Outdoor",
    anchor: "outdoor",
    blurb: "Artificial turf, outdoor kitchens, pergolas and full outdoor living.",
  },
];

/** Where a Service's photograph lives. One place, so the fallback is not repeated. */
export const showcaseSrc = (s: Service) => s.showcase ?? `/showcase/${s.slug}.webp`;

export const SERVICES: Service[] = [
  {
    slug: "kitchen",
    name: "Kitchen",
    heading: "Kitchen Remodeling in South Florida",
    title: "Kitchen Remodeling in South Florida",
    description:
      "Full kitchen remodels from design and permits to final inspection, by a Florida certified general contractor. Miami to West Palm Beach.",
    summary: "Managed end to end, from permit to punch list.",
    intro:
      "Florida Green Improvements remodels kitchens for homeowners from Miami to West Palm Beach. We take the project from design through permits to the final inspection. We are a Florida certified general contractor, license CGC1529180.",
    points: [
      {
        title: "Plan",
        body: "Permits, construction approval and material scheduling handled before anyone starts work — so the timeline you are given is the timeline you get.",
      },
      {
        title: "Design",
        body: "Work alongside our team to design the layout and aesthetics and select materials, fixtures and fittings, at no additional cost. We provide visual aids to help you envision the finished room.",
      },
      {
        title: "Build",
        body: "One licensed general contractor for the whole job, and one point of contact from demolition to final inspection.",
      },
    ],
    hero: "/atmosphere/hero-kitchen.webp",
    category: "indoor",
    legacyPath: "/kitchen/",
  },
  {
    slug: "bathroom",
    name: "Bathroom",
    heading: "Bathroom Remodeling in South Florida",
    title: "Bathroom Remodeling in South Florida",
    description:
      "Primary and full bathroom remodels from design and permits to final inspection, by a Florida certified general contractor. Miami to West Palm Beach.",
    summary: "Fixtures, layout, tiling and plumbing in one scope.",
    intro:
      "Florida Green Improvements remodels bathrooms for homeowners from Miami to West Palm Beach, from a guest bathroom to a full primary bathroom. We take the project from design through permits to the final inspection. We are a Florida certified general contractor, license CGC1529180.",
    points: [
      { title: "Layout", body: "A functional plan drawn around the room you have." },
      { title: "Fixtures & fittings", body: "Selection guided by budget and by what holds up to South Florida humidity." },
      { title: "All trades together", body: "Tiling, plumbing and finishing coordinated under a single contract." },
    ],
    hero: "/atmosphere/hero-bathroom.webp",
    category: "indoor",
    legacyPath: "/bathroom/",
  },
  {
    slug: "remodeling",
    // "Remodeling" was the trade's word for it. The client's own nav calls this
    // Home Improvement, which is also what a homeowner searches for. Slug and
    // legacy redirect are unchanged, so no ranking moves.
    name: "Home Improvement",
    heading: "Home Remodeling in South Florida",
    title: "Home Remodeling in South Florida",
    description:
      "Home remodeling and whole house renovation from Miami to West Palm Beach, planned, permitted and built by a Florida certified general contractor.",
    summary: "Whole-home interior renovation under one contract.",
    intro:
      "Florida Green Improvements remodels homes from Miami to West Palm Beach, from several rooms at once to the whole house. We plan the work, handle the permits and build it under one contract. We are a Florida certified general contractor, license CGC1529180.",
    points: [
      {
        title: "Kitchens and bathrooms",
        body: "These rooms carry most of the plumbing and electrical work in a house. In a larger remodel, we plan them together with everything around them.",
      },
      { title: "Living spaces", body: "Reconfiguration, finishes and built-ins designed around the existing structure." },
      { title: "One contractor", body: "A single licensed GC carrying the permits, the schedule and the responsibility." },
    ],
    hero: "/atmosphere/hero-remodeling.webp",
    category: "indoor",
    legacyPath: "/remodeling/",
  },
  {
    slug: "artificial-turf",
    /**
     * Q-02 CLOSED 2026-08-19. "Artaficial" is misspelled on the client's live
     * site. The <title> and <h1> were corrected in an earlier round; the slug
     * was the last place it survived, and a URL nobody types is a URL that
     * cannot rank for its own keyword. Renamed, with BOTH the WordPress path
     * and the old /services/ URL 301'd below, so nothing that ranks today is
     * thrown away. Reverting means undoing three things, not one: this slug,
     * the two redirect entries, and the two image filenames.
     */
    name: "Artificial Turf",
    title: "Artificial Grass & Turf Installation in South Florida",
    description:
      "Low-maintenance artificial grass installed for yards, roofs, patios and decks. Water-free, safe for kids and pets. Licensed, insured, background-checked installers.",
    summary: "Water-free, low-maintenance, safe for kids and pets.",
    intro:
      "Artificial grass installation involves preparing the area, laying the base and installing the turf — a low-maintenance alternative to natural grass that stays green without water. It is also a standing cost taken off the household budget: nothing to irrigate, nothing to mow and nothing to feed, so the lawn stops adding to the monthly bills and holds the same color straight through the dry season.",
    points: [
      {
        title: "Low maintenance",
        body: "A water-free surface that is safe for children and pets, easy to clean, and works on yards, roofs, patios and decks alike.",
      },
      {
        title: "Trusted installers",
        body: "All our installers are local, licensed and insured. We run background checks on everyone who will enter your home.",
      },
      { title: "Supporting local pros", body: "The crews on your job are local trades, not a subcontracted traveling team." },
    ],
    /**
     * Both photographs replaced again on 2026-08-25, same paths. The 08-19 pair
     * was lawn-dominant and still not right: the hero carried a swimming pool
     * along its right edge and the showcase plate was a house elevation with a
     * lawn in front of it. The client's note was blunt and correct — the turf
     * is what this page sells, so it has to be the thing you see. The hero is
     * now a lawn filling the frame with no pool and no elevation in it, and the
     * plate is the surface itself, laid to a gravel edge against paving.
     *
     * The intro gained the running-cost line in the same round. It says the
     * lawn stops adding to the monthly bills and leaves the arithmetic — no
     * irrigation, no mowing, no feed — to do the arguing. No figure is quoted,
     * because we have no costing from the client to quote one from.
     */
    hero: "/atmosphere/hero-artificial-turf.webp",
    category: "outdoor",
    legacyPath: "/artaficial-turf/",
  },
  {
    /**
     * NEW at the 2026-08-13 revision. The client asked that Outdoor Renovation
     * cover pergolas, outdoor kitchens and full outdoor living — none of which
     * had a page. One page rather than three: there is no page-specific copy
     * from the client for pergolas or outdoor kitchens, and inventing two
     * thin pages would be worse for both the reader and for search.
     *
     * Copy here is deliberately descriptive of scope only. No warranties, no
     * specifications, no pricing — none of that exists in client material.
     *
     * Pools joined the page on 2026-08-25 at the client's request, in both the
     * Overview and the Detail grid. It took the slot held by "Full outdoor
     * renovation", which had been restating the intro rather than adding to it,
     * so the grid is still three cards and still one row. /services/pool keeps
     * the keyword — it stays out of this page's <title> and out of first
     * position in its meta description — because the two pages answer different
     * questions: that one is "build me a pool", this one is "build me the
     * whole back of the house, pool included".
     *
     * Photography is licensed atmosphere already in the repo (see
     * public/atmosphere/CREDITS.json and public/showcase/CREDITS.json); no new
     * licence was taken for this page.
     */
    slug: "outdoor-living",
    name: "Outdoor Living Renovation",
    heading: "Outdoor Kitchens in South Florida",
    title: "Outdoor Kitchens & Pergolas in South Florida",
    description:
      "Outdoor kitchens, summer kitchens and pergolas from Miami to West Palm Beach, built under one contract by a Florida certified general contractor.",
    summary: "Outdoor kitchens, pergolas, turf and full outdoor renovation.",
    intro:
      "An outdoor kitchen, a pergola and the paving around them work better when they are planned as one project. Florida Green Improvements designs and builds outdoor living spaces for homes from Miami to West Palm Beach under a single contract. We are a Florida certified general contractor, license CGC1529180.",
    points: [
      {
        title: "Artificial turf",
        body: "A water-free lawn laid as part of the same job, with the base prepared alongside the paving and the structures instead of after them.",
      },
      {
        title: "Outdoor kitchens",
        body: "Counter, cooking and storage built into the space, with the plumbing and electrical work planned in from the start rather than added afterwards.",
      },
      {
        title: "Pergolas",
        body: "A shade structure sized and placed for the way you use the yard, permitted and built as part of the same job.",
      },
    ],
    /**
     * Photography replaced 2026-08-19. It was borrowing the free-estimate
     * still and the About plate — a house with a pool, and nothing that said
     * *outdoor living* specifically. The client's note was to show the actual
     * facilities: pool, bar, outdoor kitchen. Both images now do, and the page
     * has its own showcase plate rather than sharing About's.
     */
    hero: "/atmosphere/hero-outdoor-living.webp",
    heroPosition: "object-right md:object-center",
    category: "outdoor",
  },
  /**
   * LAST ON PURPOSE (client, 2026-11-19): Impact Windows & Doors is the
   * service the owner least wants to lead with, so it goes at the END of every
   * list and sentence on the site — nav, home, footer, form select, schema,
   * sitemap, FAQ and copy, in both languages. Array order drives all of the
   * lists; keep this entry last.
   */
  {
    slug: "windows-and-doors",
    /**
     * Dec 2026, at the client's request: Florida Green no longer does windows,
     * so this page is now Doors only. The slug stays so the URL that ranks
     * today keeps working. The copy is scope only: no ratings, no product
     * claims, no warranties.
     */
    name: "Doors",
    /**
     * This page absorbed the retired Hurricane Protection page on 2026-08-19.
     * Nothing new was written for it: the storm, utility-bill and noise copy
     * below is that page's own wording, moved rather than invented, so the
     * term a Miami homeowner actually searches for still resolves to a real
     * page instead of a redirect into a list.
     *
     * Three points, not four. The Detail grid is md:grid-cols-3 and a fourth
     * would sit alone on a second row, so the inherited material folds into
     * the intro and into point 03 instead of adding a card.
     *
     * 2026-08-25, at the client's request: the UV-protection card is gone and
     * Lower monthly bills has the slot. The two were competing for the same
     * reader anyway — one named a benefit he had not asked to be sold, the
     * other names the one he had. Point 01 gave up its "the saving continues"
     * tail in the same edit so the two cards are not both about the bill.
     * The UV sentence is deleted outright, not parked: it was the client's own
     * wording and he asked for it off the page.
     *
     * The hero is the retired Hurricane Protection photograph, restored on
     * 2026-08-25 because the client judged it the better frame — it shows a
     * wall of impact sliders on a South Florida elevation, where B99x2rnPTGk
     * showed a dusk interior with the glass barely legible.
     */
    title: "Door Installation & Replacement | South Florida",
    description:
      "New doors and door replacement, installed by a licensed general contractor serving Miami-Dade, Broward and Palm Beach. Free estimates, financing available.",
    summary: "Installed by one licensed contractor, as part of the job.",
    intro:
      "We install and replace doors on their own or as part of a renovation, under the same permit, schedule and contract as the rest of the work. The old door comes out, the opening and the frame are prepared, and the new door is fitted, trimmed and finished by one licensed general contractor.",
    points: [
      {
        title: "Fitted to the opening",
        body: "The opening is measured before anything is ordered, and the frame is prepared so the new door closes and seals properly.",
      },
      {
        title: "Part of the renovation",
        body: "Doors are planned with the rest of the room, so the hardware, the trim and the finish are chosen alongside the floors and the walls.",
      },
      {
        title: "One licensed contractor",
        body: "The permit where one is needed, the schedule and the responsibility sit with a single Florida certified general contractor.",
      },
    ],
    hero: "/atmosphere/hero-windows-and-doors.webp",
    /**
     * Indoor since 2026-08-19, at the client's request. It sits oddly beside
     * kitchens and bathrooms on paper, but it is the right call for the
     * reader: what a homeowner is buying is the room — the light, the quiet
     * and the bill — and the window is the thing that changes it. The storm
     * rating is on the page; it is no longer the shelf it is sold from.
     */
    category: "indoor",
    legacyPath: "/windows-and-doors/",
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const servicesByCategory = (id: CategoryId) => SERVICES.filter((s) => s.category === id);

/** Nav is intentionally short — The Vault withholds. Full list lives in the footer. */
export const PRIMARY_NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/* ══ REVISION-ROUND CONTENT · 2026-08-13 ═══════════════════════════════
   Everything below was requested by the client in the first revision round.

   SOURCING RULE, and it is not optional: every factual claim here is either
   (a) lifted from the client's own live site — the crawl is in baseline/crawl
   — or (b) a description of scope that carries no promise. Nothing about
   warranties, interest rates, approval odds, terms, tax or government
   programmes has been written that the client did not already publish. See
   the open questions at the end of this file.                            */

/**
 * The four things a visitor is here to buy, in the client's own words. Used by
 * the lead popup and by the "what do you need?" select on the quote form.
 * `service` matches a SERVICES name so the form's own validation accepts it.
 */
export const RENOVATION_CATEGORIES = [
  { label: "Kitchen", service: "Kitchen", href: "/services/kitchen" },
  { label: "Bathroom", service: "Bathroom", href: "/services/bathroom" },
  {
    label: "Outdoor Living Space",
    service: "Outdoor Living Renovation",
    href: "/services/outdoor-living",
  },
  {
    label: "Doors",
    service: "Doors",
    href: "/services/windows-and-doors",
  },
];

/**
 * Why Choose Us. Four of these six are the client's own "Why Choose Us" block,
 * carried over near-verbatim from /about-us and the homepage. The two that are
 * not — Lower Utility Bills and Home Value — are the client's homepage
 * "Why you should go florida green improvements?" cards, edited only to drop
 * the retired services (AC, roofing) they originally named.
 */
export const WHY_CHOOSE_US = [
  {
    title: "Professional expertise",
    body: "Our technicians bring years of experience and the best equipment in the industry, on every installation.",
  },
  {
    title: "Best quality materials",
    body: "All of our materials are of the highest standard, providing the protection your home needs as well as saving on your energy costs.",
  },
  {
    title: "Customer satisfaction",
    body: "We guarantee our work and strive to ensure our clients' happiness, with clear communication and reliable service from first call to final inspection.",
  },
  {
    title: "Affordable solutions",
    body: "Financing is available through the banks and financing programs we work with, subject to the lender's approval.",
  },
  {
    title: "More value in the home",
    body: "Homes with updated kitchens and bathrooms hold a higher market value and find buyers more quickly in the Florida market.",
  },
  {
    title: "Lower utility bills",
    body: "Artificial turf needs no irrigation, no mowing and no feed, so the lawn stops adding to the monthly bills.",
  },
];

/**
 * Financing. The client's /finance page is the only source here.
 *
 * DELIBERATELY OMITTED, and do not add them back without written confirmation:
 * the "up to 30 years", "fixed rates", "low interest rates regardless of credit
 * score" comparison table, and the PACE programme named in step 2 of the old
 * three-step process. Those are specific financial and government-programme
 * claims; the revision brief forbids publishing them unless the client
 * confirms them in writing. See Q-04 below.
 */
export const FINANCING = {
  eyebrow: "Financing",
  heading: "Financing available.",
  intro:
    "To maintain, repair or renovate your home, you can secure a home improvement loan. There are several funding options and each is worth weighing properly. Talk to us and we will arrange for someone to walk you through the options and find the best approach for your project.",
  cards: [
    {
      title: "Flexible financing",
      body: "Financing arranged around your project, so the work can start without upfront strain on your household budget.",
    },
    {
      title: "Straightforward approval",
      body: "Swift, seamless processing designed to stay accessible whatever your credit history.",
    },
  ],
  /** Eligibility is not ours to promise. This line stays wherever terms appear. */
  disclaimer:
    "Financing is subject to the lender's approval and terms. Ask us during the visit to your home and we will confirm what is available for your project.",
};

/**
 * FAQ. Adapted from the client's own homepage FAQ. The service list in Q1 was
 * rewritten to match what the company actually sells today — the original
 * named solar and HVAC, which were retired. Nothing legal, financial,
 * insurance, tax or eligibility-related has been answered beyond what the
 * client already published.
 */
export const FAQS = [
  {
    q: "What services does Florida Green Improvements offer?",
    a: "We cover kitchen remodeling, bathroom remodeling, whole-home improvement, outdoor renovation — artificial turf, outdoor kitchens and pergolas — and door installation.",
  },
  {
    q: "Are your contractors licensed and insured?",
    a: `Yes. We are fully licensed (${BUSINESS.license}) and insured. Our team is made up of seasoned professionals with years of specific industry expertise, and every installer who will enter your home is background-checked.`,
  },
  {
    q: "How long does a typical project take from start to finish?",
    a: "It depends on the complexity and the scope. We work to complete projects efficiently while holding the quality of the workmanship, and we give you a timeline estimate during the consultation.",
  },
  {
    q: "Do you charge for an estimate or a design consultation?",
    a: "No. Estimates are free and carry no obligation, and design consultation — layout, materials, fixtures and finishes, with visual aids so you can see the room before it is built — is included at no additional cost.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes. Financing is available through the banks and financing programs we work with, subject to the lender's approval. Ask us about it during the visit to your home.",
  },
  {
    q: "Which areas do you serve?",
    a: `We work across Miami-Dade, Broward and Palm Beach counties, including ${BUSINESS.address.locality}, Miami and Aventura.`,
  },
  {
    q: "Are your products environmentally friendly?",
    a: "We prioritize sustainability and environmental responsibility when we select products. The materials we specify for remodeling are chosen to reduce environmental impact as well as to last.",
  },
];

/**
 * Google reviews. VERBATIM, captured from the Google Business Profile on
 * 2026-08-13 (5.0 from 44 reviews, profile CID 2743427625117483435).
 *
 * DO NOT EDIT THE TEXT. Where a review is longer than what Google serves in
 * its collapsed card, `truncated: true` marks it and the component appends a
 * "…" plus a link to the full review on Google. Rewriting, tidying or
 * completing a customer's words is fabrication, and it is also the fastest way
 * to get a review-rich-result penalty.
 *
 * To refresh: open the profile, copy the text exactly, and update `capturedOn`.
 */
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=2743427625117483435";

export const GOOGLE_REVIEWS = {
  capturedOn: "2026-08-13",
  items: [
    {
      author: "Ofir Hershkovitz",
      rating: 5,
      truncated: true,
      body: "Florida Green Improvements did an amazing job renovating our kitchen and bathroom. The results are absolutely stunning! The entire process was extremely clean, no dust or mess, exactly as promised.",
    },
    {
      author: "Daniel Arie",
      rating: 5,
      truncated: true,
      body: "I had an amazing experience with this company remodeling my kitchen. The whole process was smooth, professional, and completed on time. The quality of the work exceeded my expectations and the attention to detail was impressive.",
    },
    {
      author: "Tal Nemzer",
      rating: 5,
      truncated: false,
      body: "Amazing experience from start to finish. The team was professional, honest, responsive, and delivered outstanding quality work. Everything was done on time with great attention to detail, and the entire process was smooth and stress-free. You can tell they truly care about their clients and take pride in their work. Highly recommend!",
    },
  ],
};

/**
 * 301 map — every legacy WordPress URL must land somewhere on the new site or
 * the rankings that exist today are thrown away at cutover.
 */
export const LEGACY_REDIRECTS: { from: string; to: string }[] = [
  { from: "/about-us", to: "/about" },
  /* Was /contact. There is a financing section now, so the page that used to
     rank for "florida green finance" lands on the thing it was about. */
  { from: "/finance", to: "/#financing" },
  /**
   * Roofing, air conditioning and solar were retired at the client's request.
   * Those pages carry whatever ranking the old site earned, so they must land
   * somewhere real rather than 404 — the service list is the honest
   * destination. Both the WordPress paths and the short-lived /services/ URLs
   * are covered, since the review copy was shared before the cut.
   */
  { from: "/roofing", to: "/#services" },
  { from: "/air-conditioning", to: "/#services" },
  { from: "/solar-panels", to: "/#services" },
  { from: "/services/roofing", to: "/#services" },
  { from: "/services/air-conditioning", to: "/#services" },
  { from: "/services/solar-panels", to: "/#services" },
  /**
   * Retired 2026-08-19. These two are NOT the roofing case — they are not
   * dead scope, they are scope that moved, so neither lands on the services
   * list. Hurricane Protection went to Impact Windows & Doors, which now
   * carries its copy verbatim; Landscape went to Outdoor Living Renovation,
   * whose scope already covers turf, paving, planting and structures. Both
   * the WordPress paths and the /services/ URLs are covered, because the
   * /services/ ones were live on the new build before the cut.
   */
  { from: "/impact-window-hurricane-protection", to: "/services/windows-and-doors" },
  { from: "/services/impact-window-hurricane-protection", to: "/services/windows-and-doors" },
  { from: "/landscape", to: "/services/outdoor-living" },
  /* Dec 2026: Florida Green does not build pools. The service page is gone;
     both the WordPress path and the /services/ URL land on Outdoor Living. */
  { from: "/pool", to: "/services/outdoor-living" },
  { from: "/services/pool", to: "/services/outdoor-living" },
  { from: "/es/services/pool", to: "/es/services/outdoor-living" },
  { from: "/services/landscape", to: "/services/outdoor-living" },
  /**
   * Q-02, closed 2026-08-19: the turf slug lost its misspelling. `legacyPath`
   * on the service still reads "/artaficial-turf/" — that is the client's real
   * WordPress URL and it MUST keep the typo, because it is the thing being
   * redirected FROM. It is auto-mapped by the spread below, which now sends it
   * to the corrected slug. Only the /services/ form needs adding by hand: it
   * was live on the new build under the old spelling before the rename.
   */
  { from: "/services/artaficial-turf", to: "/services/artificial-turf" },
  ...SERVICES.filter((s) => s.legacyPath).map((s) => ({
    from: s.legacyPath!.replace(/\/$/, ""),
    to: `/services/${s.slug}`,
  })),
];

/* ── OPEN QUESTIONS FOR THE CLIENT ────────────────────────────────────
   Q-04  Financing detail. His /finance page published "up to 30 years",
         "fixed rates", "low interest rates regardless of credit score",
         "approval not based on credit score", and named PACE financing in
         its three-step process. None of that is on the new site: they are
         specific financial and government-programme claims and we cannot
         verify them. If he confirms which are current and correct, they can
         go back into FINANCING above.
   Q-05  "We guarantee our work" is his own wording and is used as-is under
         Customer satisfaction. No warranty LENGTH is stated anywhere,
         because none was ever published. If a warranty exists, we need the
         actual terms before it goes on the site.
   Q-06  Google review text. Two of the three reviews are longer than the
         card Google serves; they are shown as exact excerpts marked with an
         ellipsis and linked to the full review. If he can export the full
         text from his Business Profile we can show them complete.        */
