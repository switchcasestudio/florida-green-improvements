import {
  BUSINESS,
  CATEGORIES,
  FAQS,
  FINANCING,
  PRIMARY_NAV,
  RENOVATION_CATEGORIES,
  SERVICES,
  WHY_CHOOSE_US,
  servicesByCategory,
} from "@/lib/business";

/**
 * Every visible English string, in one shape that es.ts must match exactly.
 * The service catalogue, FAQ, financing and "why us" copy still live in
 * business.ts with their sourcing notes; this file only points at them.
 *
 * `client` is the part sent to the browser, so it stays small and holds plain
 * data only. Everything else is read by Server Components and never ships.
 */
export const en = {
  /**
   * Alt text by image path (Dec 2026). Every photograph on the site is
   * licensed stock (see the CREDITS.json files), so each one describes what
   * is in the picture and never calls it a Florida Green project.
   * Background photographs behind text keep alt="" on purpose.
   */
  imageAlt: {
    "/atmosphere/hero-luxury.webp": "Modern white house with floor-to-ceiling windows and a green lawn",
    "/atmosphere/statement-luxury.webp": "Double-height living room with a glass staircase and a pendant chandelier",
    "/process/plan.webp": "Construction drawings with a pencil and a scale ruler",
    "/process/design.webp": "Stone, tile and finish samples laid out side by side",
    "/process/build.webp": "Living room with wood-paneled walls, a fireplace and chandeliers",
    "/showcase/about.webp": "Modern single-story house with a large lawn and an outdoor terrace",
    "/showcase/kitchen.webp": "Kitchen island with a marble countertop, bar stools and a gas range",
    "/showcase/bathroom.webp": "Freestanding white bathtub on a marble floor beside a large window",
    "/showcase/remodeling.webp": "Living room with a gray sectional sofa, built-in shelves and sliding glass doors",
    "/showcase/artificial-turf.webp": "Backyard with artificial turf, stepping stones and outdoor chairs",
    "/showcase/outdoor-living.webp": "Outdoor kitchen with a stone counter and cooktop under a pergola",
    "/showcase/windows-and-doors.webp": "Open living space with wood floors and floor-to-ceiling glass doors",
    "/atmosphere/hero-kitchen.webp": "White kitchen with a marble waterfall island, gold bar stools and pendant lights",
    "/atmosphere/hero-bathroom.webp": "Marble bathroom with a freestanding tub, a gold-framed mirror and a wood vanity",
    "/atmosphere/hero-remodeling.webp": "Bright living room with a vaulted ceiling, a fireplace and light wood floors",
    "/atmosphere/hero-artificial-turf.webp": "Strip of artificial turf between stone pavers and gravel",
    "/atmosphere/hero-outdoor-living.webp": "Covered patio with an outdoor kitchen and grill facing the backyard",
    "/atmosphere/hero-windows-and-doors.webp": "Modern two-story house with large sliding glass doors on both floors",
  } as Record<string, string>,
  licenseLabel: BUSINESS.licenseLabel as string,
  tagline: BUSINESS.tagline as string,
  license: "License",
  googleReviews: "Google reviews",
  requestQuote: "Request a quote",
  home_: "Home",
  services: SERVICES,
  categories: CATEGORIES,
  faqs: FAQS,
  financing: FINANCING,
  whyChooseUs: WHY_CHOOSE_US,
  meta: {
    ogLocale: "en_US",
    title: `${BUSINESS.name} | Kitchens, Bathrooms & Outdoor Living`,
    description:
      "Licensed general contractor serving Miami-Dade, Broward and Palm Beach. Kitchens, bathrooms, full remodels, turf, outdoor living and doors. Rated 4.7 from 49 Google reviews. License CGC1529180.",
    ogDescription:
      "Licensed general contractor in North Miami Beach. Rated 4.7 from 49 Google reviews. License CGC1529180.",
    twitterDescription:
      "Licensed general contractor in North Miami Beach. Rated 4.7 from 49 Google reviews.",
    ogAlt:
      "Florida Green Improvements — licensed general contractor, North Miami Beach, Florida. License CGC1529180. Rated 4.7 from 49 Google reviews.",
    catalogName: "Home improvement services",
    aboutTitle: "About — Licensed General Contractor in North Miami Beach",
    aboutDescription:
      "Florida Green Improvements is a licensed general contractor (CGC1529180) serving Miami-Dade, Broward and Palm Beach, rated 4.7 from 49 Google reviews. One team, one permit, one point of contact.",
    contactTitle: "Contact & Free Estimates",
    contactDescription:
      "Request a free estimate from Florida Green Improvements. Licensed Florida general contractor CGC1529180 serving Miami-Dade, Broward and Palm Beach. Call (786) 238-1213.",
  },
  skipLink: "Skip to content",
  home: {
    heroLede:
      "Kitchens, full remodels and outdoor living for South Florida homes that have to survive the season and still look like this.",
    licensedInsured: "Licensed & insured",
    area: "Miami-Dade, Broward and Palm Beach",
    aboutEyebrow: "About",
    aboutHeading: "One contractor for the whole job.",
    aboutBody:
      "Florida Green Improvements is a licensed general contractor working across kitchen and bathroom remodeling, outdoor renovation and doors. One permit, one schedule, one point of contact — from the first drawing to the final inspection.",
    aboutCta: "About the company",
    servicesHeading: "Services",
    processHeading: "How it works",
    process: [
      {
        title: "Plan",
        body: "Permits, construction approval and material scheduling are handled before anyone starts work — so the timeline you are given is the timeline you get.",
      },
      {
        title: "Design",
        body: "We work through layout, materials, fixtures and finishes with you, with visual aids so you can see the room before it is built. At no additional cost.",
      },
      {
        title: "Build",
        body: "One licensed general contractor carries the permit, the schedule and the responsibility from demolition through final inspection.",
      },
    ],
    freeConsultation: "Free Consultation",
    freeEstimates: "Free estimates",
    ctaHeading: "Ready to transform your living space?",
    ctaBody:
      "Tell us what you are planning. We will come out, look at it properly, and give you a number you can rely on.",
  },
  about: {
    nav: "About",
    eyebrow: "Since 2023",
    heading: "Built by people who answer the phone",
    whoWeAre: "Who we are",
    lead: "Florida Green Improvements offers high-quality home construction and improvement services at an affordable price. As a team of experts, we deliver exceptional craftsmanship, using our knowledge and experience to transform your home.",
    body: "We are a licensed Florida general contractor, which means one company carries the permit, the schedule and the responsibility for the whole job — full interior renovation, everything outside the walls and doors. You are not managing five trades. You are calling one number.",
    onRecord: "On the record",
    trades: "Trades under one contract",
    ctaHeading: "Ready to transform your living space?",
  },
  contactPage: {
    nav: "Contact",
    eyebrow: "Free estimates · No obligation",
    heading: "Tell us what you are planning",
  },
  service: {
    overview: "Overview",
    detail: "Detail",
    freeEstimate: "Free estimate",
    cta: (name: string) => `Talk to us about your ${name} project`,
    also: "Also from Florida Green",
  },
  notFound: {
    heading: "This page is not here",
    body: "The link may be out of date. Everything we do is on the homepage, or call us and we will point you at it.",
    back: "Back to home",
  },
  footer: {
    blurb:
      "A licensed Florida general contractor working across kitchen and bathroom remodeling, outdoor renovation and doors in Miami-Dade, Broward and Palm Beach.",
    services: "Services",
    contact: "Contact",
    onInstagram: "Florida Green Improvements on Instagram",
    onFacebook: "Florida Green Improvements on Facebook",
    financing: "Financing",
    faq: "FAQ",
    siteBy: "Site by",
  },
  reviews: {
    eyebrow: "Reviews",
    heading: "What our customers say on Google",
    stars: (n: number) => `${n} out of 5 stars`,
    readFull: "Read the full review on Google",
    verified: "Verified Google review",
    readAll: (n: number) => `Read all ${n} reviews`,
    note: "Reviews are shown as written by the customer on Google.",
  },
  why: {
    eyebrow: "Why choose us",
    heading: "Why homeowners choose Florida Green",
    body: "Our commitment is to provide the best service to homeowners like you — work that holds up in the Florida climate, at a price that works with your budget.",
    cta: "Get a free estimate",
  },
  financingUi: {
    heading: "Financing available",
    subheading: "Ask us during the visit",
    cta: "Check your options",
  },
  faqUi: {
    eyebrow: "FAQ",
    heading: "Got a question?",
    body: "If you have a question for us, see if we have answered it below — these are the ones people ask us about the most.",
    cta: "Ask us something else",
  },
  client: {
    locale: "en" as "en" | "es",
    nav: {
      primary: PRIMARY_NAV,
      categories: CATEGORIES.map((c) => ({
        id: c.id,
        label: c.label,
        anchor: c.anchor,
        services: servicesByCategory(c.id).map((s) => ({ slug: s.slug, name: s.name })),
      })),
      homeLabel: "Florida Green Improvements — home",
      freeConsultation: "Free Consultation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      menu: "Menu",
      call: "Call",
      requestQuote: "Request a quote",
      language: "Language",
    },
    consent: {
      label: "Cookie preferences",
      body: "We use Google Analytics to see how people find this site. Nothing is stored on your device unless you accept.",
      accept: "Accept",
      decline: "Decline",
    },
    form: {
      /** `value` is what the API validates and the client reads in the lead email: always English. */
      serviceOptions: SERVICES.map((s) => ({ value: s.name, label: s.name })),
      genericError: "Something went wrong. Please try again.",
      networkError: "We could not reach the server. Please check your connection and try again.",
      received: "Request received",
      thanks: "Thank you — we have it.",
      followUp: "We will be in touch shortly to arrange a time to come and look at the work properly.",
      name: "Name",
      namePlaceholder: "Your full name",
      phone: "Phone",
      email: "Email",
      emailPlaceholder: "you@example.com",
      need: "What do you need?",
      selectService: "Select a service",
      somethingElse: "Something else",
      about: "About the project",
      aboutPlaceholder: "Roughly what are you planning, and where is the property?",
      help: "A sentence or two is plenty — we will follow up with the detail.",
      sending: "Sending…",
      send: "Send request",
    },
    popup: {
      offer: "Free estimate · No obligation",
      heading: "Renovate your home",
      lede: "Tell us which part of the home you are planning and we will come out, look at it properly, and give you a number you can rely on.",
      question: "What are you renovating?",
      categories: RENOVATION_CATEGORIES.map((c) => ({ label: c.label, service: c.service })),
      cta: "Request a free quote",
      close: "Close",
    },
    contact: {
      showcase: ["Kitchens", "Bathrooms", "Remodeling", "Artificial turf", "Outdoor living"],
      showcaseAlt: ["Kitchen island with a marble countertop, bar stools and a gas range", "Freestanding white bathtub on a marble floor beside a large window", "Living room with a gray sectional sofa, built-in shelves and sliding glass doors", "Backyard with artificial turf, stepping stones and outdoor chairs", "Outdoor kitchen with a stone counter and cooktop under a pergola"],
      offer: "Free estimate · No obligation",
      heading: "Tell us what you are planning",
      body: "We will come out, look at the work properly, and give you a number you can rely on.",
      requestQuote: "Request a quote",
      callUs: "Call us",
      hours: "Monday to Friday, 9am–5pm",
      office: "Office",
      reviews: "reviews",
      previous: "Previous image",
      next: "Next image",
    },
  },
};

export type Dictionary = typeof en;
export type ClientDictionary = Dictionary["client"];
