import type { Guide, LongForm } from "./types";

/**
 * Sources read December 21, 2026: Florida Statutes 553.73, 553.79, 553.792,
 * 713.02, 713.13, 713.135, 489.103, 489.105 and 489.113; Florida Building
 * Commission workplan; Miami-Dade 9th Edition notice and homeowner permit page;
 * City of West Palm Beach permit FAQ; City of Miami residential permit guide;
 * FEMA guidance on substantial improvement (NFIP).
 * Nothing here states a price, a timeline or a warranty for the company.
 */
export const serviceLongForm: Record<string, LongForm> = {
  kitchen: {
    sections: [
      {
        id: "included",
        heading: "What a full kitchen remodel includes",
        blocks: [
          { p: "A full remodel usually goes past new cabinets and countertops. Depending on your plans, the scope can include:" },
          {
            ul: [
              "**Layout changes:** moving the sink, range or refrigerator, opening a wall or adding an island.",
              "**Cabinets, countertops and backsplash.**",
              "**Plumbing** for the sink, dishwasher, ice maker and any new fixtures.",
              "**Electrical:** dedicated circuits for appliances, lighting, and outlets where you prepare food.",
              "**Ventilation** for the range hood.",
              "**Flooring, drywall, paint and trim.**",
              "**Appliance installation and final connections.**",
            ],
          },
          { p: "Before you sign, check that the written scope says what is included and what is not." },
        ],
      },
      {
        id: "decisions",
        heading: "Decisions to make before demolition",
        blocks: [
          { p: "**Layout.** Keeping the sink and range where they are usually costs less than moving them, because plumbing, gas and ventilation stay in place. Moving them can be worth it when the current layout does not work for how you cook. Ask for both options, priced, before you commit." },
          { p: "**Cabinets.** Ask for the cabinet lead time when you choose them. Ordering before demolition shortens the time you are without a kitchen." },
          { p: "**Appliances.** Cabinet openings are built around your appliances. Have the exact models, or at least their specification sheets, before the cabinets are ordered." },
          { p: "**Countertops.** Stone countertops are measured on site once the base cabinets are installed, then fabricated. Choose the material and edge early so fabrication can start as soon as the cabinets are in." },
        ],
      },
      {
        id: "permits",
        heading: "Permits for a kitchen remodel",
        blocks: [
          { p: "Florida law requires a permit to alter or repair a building unless the work is exempt. Moving plumbing, adding circuits or changing walls is alteration work, so plan on a permit and inspections. Your building department decides what each job requires." },
          { p: "On contracts over $2,500, Florida law also calls for a Notice of Commencement, a short form recorded with the county clerk before work begins." },
          { p: "We handle the permits and schedule the inspections as part of the job. Plumbing and electrical work is done by licensed contractors in those trades, as Florida law requires. Our [guide to remodeling permits](/guides/remodeling-permits) explains the rules and lists the building department for each area." },
        ],
      },
      {
        id: "during",
        heading: "What happens in your home during the work",
        blocks: [
          { p: "**Your kitchen will be out of service.** Plan where you will keep a refrigerator, a microwave and a place to wash dishes." },
          { p: "**A typical sequence** runs like this: protection and demolition, rough plumbing and electrical, inspection, drywall, cabinets, countertop measurement and installation, backsplash, appliances and fixtures, then the final inspection." },
        ],
      },
      {
        id: "problems",
        heading: "What can go wrong, and how to plan for it",
        blocks: [
          { p: "**Hidden damage.** Water damage under the sink or behind the dishwasher, termite damage and outdated wiring are usually found only after demolition. Keep part of your budget in reserve, and agree in writing on how extra work is priced and approved." },
          { p: "**Late materials.** A missing cabinet or a backordered appliance can stop the job. Confirm orders and delivery dates before demolition." },
          { p: "**A failed inspection.** The work has to be corrected and inspected again, which delays every trade that comes after it." },
        ],
      },
      {
        id: "kitchen-and-bath",
        heading: "Kitchen and bath remodeling in one project",
        blocks: [
          { p: "If you also plan to remodel a bathroom, both can go into one project. Plumbing and electrical work are planned together, and you go through one construction period instead of two. See [bathroom remodeling](/services/bathroom) or, if the project reaches further into the house, [interior remodeling](/services/remodeling)." },
        ],
      },
      {
        id: "cost",
        heading: "What a kitchen remodel costs",
        blocks: [
          { p: "Cost depends on the size of the kitchen, whether the layout changes, the cabinet line, the countertop material and the appliances. We give you a number after we see the kitchen and hear what you want. [Tell us about your kitchen](/contact) and what is not working today." },
        ],
      },
    ],
    faqHeading: "Kitchen remodeling questions",
    faqs: [
      {
        q: "Do I need a permit to remodel my kitchen in Florida?",
        a: "In most cases, yes. Florida law requires a permit to alter or repair a building unless the work is exempt, and moving plumbing, adding circuits or changing walls are alterations. Your building department decides what your job requires.",
      },
      {
        q: "How long will my kitchen be out of service?",
        a: "It depends on the scope and on how long the materials take to arrive. Choosing cabinets and appliances before demolition is what shortens it most. Ask for a written schedule before work starts.",
      },
      {
        q: "Can I save money by keeping the same layout?",
        a: "Usually, yes. Keeping the sink, range and refrigerator where they are avoids moving plumbing, gas and ventilation. If the current layout does not work for you, ask for both options priced so you can compare.",
      },
      { q: "Do you remodel kitchens in condos?", a: "No. We do not take on condo projects." },
      {
        q: "How do I check your license?",
        a: "Search license CGC1529180 on [myfloridalicense.com](https://www.myfloridalicense.com/portalsearches/VerifyLicensee), the Florida Department of Business and Professional Regulation site. It shows the license type and status.",
      },
    ],
  },
  bathroom: {
    sections: [
      {
        id: "included",
        heading: "What a full bathroom remodel includes",
        blocks: [
          { p: "A full remodel takes the room down to the studs, or to the slab where needed, and rebuilds it. Depending on the room, the scope can include:" },
          {
            ul: [
              "**Demolition** of the tub, shower, vanity, tile and fixtures.",
              "**Plumbing:** new supply lines and valves, a relocated drain, and the rough-in for a new shower, a freestanding tub or a double vanity.",
              "**Waterproofing** of the shower walls and floor before the tile goes on.",
              "**Electrical:** lighting, outlets, the exhaust fan, and a heated floor or a lighted mirror if you want one.",
              "**Tile, vanity, countertop, toilet, glass enclosure and accessories.**",
              "**Drywall, paint and trim.**",
            ],
          },
          { p: "Before you sign, check that the written scope says what is included and what is not." },
        ],
      },
      {
        id: "primary",
        heading: "Primary bathroom remodels",
        blocks: [
          { p: "A primary bathroom is usually the larger job: two sinks, a walk-in shower, sometimes a freestanding tub, more storage and better light. These are the choices that change the budget the most:" },
          { p: "**Tub, shower or both.** If you never use the tub, a larger walk-in shower can take its place. If you plan to sell, ask your real estate agent whether buyers in your area expect at least one tub in the house." },
          { p: "**Moving fixtures.** Moving a toilet or a shower drain on a concrete slab means cutting into the floor to reroute the line. Keeping fixtures where they are avoids that cost." },
          { p: "**A shower without a curb.** It has no step at the entry, which makes it easier to use as you get older. The floor has to be recessed or sloped so the water stays inside, and that is decided in the design." },
          { p: "**Storage and light.** A larger vanity, a niche in the shower wall, a linen cabinet and good lighting at the mirror make a difference every day." },
        ],
      },
      {
        id: "decisions",
        heading: "Decisions to make before demolition",
        blocks: [
          { p: "**Fixtures.** The shower valve and the drain go inside the wall and the floor before any tile. Choose the fixtures before the rough plumbing starts." },
          { p: "**Vanity.** Its size and the position of the sinks set where the plumbing comes out of the wall." },
          { p: "**Tile.** Ask for the lead time when you choose it, and order enough to cover cuts and a few spare pieces." },
        ],
      },
      {
        id: "humidity",
        heading: "Waterproofing and ventilation",
        blocks: [
          { p: "South Florida humidity is hard on bathrooms, and two parts of the job matter most for how the room holds up." },
          { p: "**Waterproofing under the tile.** Tile and grout are not waterproof by themselves. A membrane behind and under them keeps water out of the walls and the floor. You will not see it once the tile is up, so ask any contractor how they waterproof the shower and whether you can look at it before it is covered." },
          { p: "**Ventilation.** An exhaust fan sized for the room and vented to the outside removes the moisture that feeds mold on ceilings and grout." },
        ],
      },
      {
        id: "permits",
        heading: "Permits for a bathroom remodel",
        blocks: [
          { p: "Florida law requires a permit to alter or repair a building unless the work is exempt. Rerouting drains, adding circuits or changing walls is alteration work, so plan on a permit and inspections. Your building department decides what each job requires." },
          { p: "We handle the permits and schedule the inspections as part of the job. Plumbing and electrical work is done by licensed contractors in those trades, as Florida law requires. Our [guide to remodeling permits](/guides/remodeling-permits) explains the rules and lists the building department for each area." },
        ],
      },
      {
        id: "during",
        heading: "What happens in your home during the work",
        blocks: [
          { p: "**If it is your only full bathroom,** plan where you will shower while the work lasts." },
          { p: "**Water shutoffs.** Some steps mean shutting off the water to part or all of the house for a few hours. Ask to be told in advance." },
          { p: "**A typical sequence** runs like this: protection and demolition, rough plumbing and electrical, inspection, drywall and waterproofing, tile, vanity and fixtures, glass, then the final inspection." },
        ],
      },
      {
        id: "problems",
        heading: "What can go wrong, and how to plan for it",
        blocks: [
          { p: "**Hidden water damage.** A slow leak behind a shower wall or under a toilet can rot framing for years without showing. It is usually found during demolition. Keep part of your budget in reserve, and agree in writing on how extra work is priced and approved." },
          { p: "**Old drain lines.** In an older house the drain under the bathroom may be original. If it is damaged, replace it while the floor is open." },
          { p: "**Late materials.** Tile on backorder or the wrong shower glass can stop the job. Confirm orders and delivery dates before demolition." },
        ],
      },
      {
        id: "kitchen-and-bath",
        heading: "Kitchen and bath remodeling in one project",
        blocks: [
          { p: "A bathroom and the kitchen can go into the same project, with the plumbing and electrical work planned together. See [kitchen remodeling](/services/kitchen) or, if the project reaches further into the house, [home remodeling](/services/remodeling)." },
        ],
      },
      {
        id: "cost",
        heading: "What a bathroom remodel costs",
        blocks: [
          { p: "Cost depends on the size of the room, whether fixtures move, the tile, the vanity and the glass. A primary bathroom with a new layout usually costs more than a guest bathroom rebuilt in place. We give you a number after we see the room. [Tell us about your bathroom](/contact), what bothers you about it today and what you want instead." },
        ],
      },
    ],
    faqHeading: "Bathroom remodeling questions",
    faqs: [
      {
        q: "Do I need a permit to remodel a bathroom in Florida?",
        a: "In most cases, yes. Florida law requires a permit to alter or repair a building unless the work is exempt, and rerouting drains, adding circuits or changing walls are alterations. Your building department decides what your job requires.",
      },
      {
        q: "Can you replace my tub with a walk-in shower?",
        a: "Yes. The drain often has to move, the floor is rebuilt so the shower drains properly, and the waterproofing is done new along with it.",
      },
      {
        q: "How long will I be without the bathroom?",
        a: "It depends on the size of the room, on whether fixtures move and on how long the materials take to arrive. Choosing fixtures and tile before demolition shortens it. Ask for a written schedule before work starts.",
      },
      {
        q: "Can my house have a shower without a curb?",
        a: "Usually, if it is planned in the design. The shower floor has to sit lower or slope toward the drain, and on a concrete slab that means cutting and reshaping part of it.",
      },
      {
        q: "Do you remodel bathrooms in condos?",
        a: "No. We do not take on condo projects.",
      },
      {
        q: "How do I check your license?",
        a: "Search license CGC1529180 on [myfloridalicense.com](https://www.myfloridalicense.com/portalsearches/VerifyLicensee), the Florida Department of Business and Professional Regulation site. It shows the license type and status.",
      },
    ],
  },
  remodeling: {
    sections: [
      {
        id: "included",
        heading: "What a whole house remodel can include",
        blocks: [
          { p: "A whole house remodel is several projects run as one. Depending on the house and your plans, the scope can include:" },
          {
            ul: [
              "**Kitchen and bathrooms.** See [kitchen remodeling](/services/kitchen) and [bathroom remodeling](/services/bathroom) for what each one involves.",
              "**Layout changes:** removing or moving interior walls, opening the kitchen to the living area, or turning two small rooms into one.",
              "**Flooring** through the house, so the rooms match.",
              "**Plumbing and electrical updates** while walls and floors are open.",
              "**Interior doors, trim, closets and built-ins.**",
              "**Drywall, ceilings and paint.**",
            ],
          },
          { p: "Before you sign, check that the written scope says, room by room, what is included and what is not." },
        ],
      },
      {
        id: "all-at-once",
        heading: "Whole house or room by room",
        blocks: [
          { p: "**All at once** costs more up front. In return, demolition, protection and cleanup happen once, plumbing and electrical can be planned for the whole house, and you go through one construction period." },
          { p: "**Room by room** makes sense when the budget comes in stages, when you cannot leave the house, or when only part of it needs work. Have the full scope planned first, so a later phase does not tear out what an earlier one built." },
          { p: "Ask for a price on both routes before you decide." },
        ],
      },
      {
        id: "planning",
        heading: "How a whole house remodel is planned",
        blocks: [
          { p: "**Existing conditions.** The age and state of the plumbing and electrical, signs of past water damage and which walls carry load shape both the scope and the budget. They come before the design." },
          { p: "**Scope and design.** Layout, finishes and fixtures are decided room by room and written down. The more that is settled before construction, the fewer changes later." },
          { p: "**Drawings and permits.** Removing a load-bearing wall may require drawings signed by an architect or an engineer. Your building department decides what your project needs." },
          { p: "**Construction in sequence.** Demolition, rough plumbing and electrical, inspections, drywall, then finishes room by room, ending with the final inspections." },
        ],
      },
      {
        id: "living-in",
        heading: "Living in the house during the remodel",
        blocks: [
          { p: "Some homeowners move out for the whole project. Others stay, with the work split so there is always a working bathroom and a place to cook. Staying usually adds time, because crews work around the rooms in use and protection is set up more than once. Settle it before the schedule is set." },
        ],
      },
      {
        id: "permits",
        heading: "Permits and the 50 percent flood rule",
        blocks: [
          { p: "Florida law requires a permit to alter or repair a building unless the work is exempt, and a whole house remodel normally involves several permits and inspections. On contracts over $2,500, the law also calls for a Notice of Commencement, recorded with the county clerk before work begins." },
          { p: "We handle the permits and schedule the inspections as part of the job. Plumbing and electrical work is done by licensed contractors in those trades, as Florida law requires. Our [guide to remodeling permits](/guides/remodeling-permits) explains the rules and lists the building department for each area." },
          { p: "**If your home is in a FEMA flood hazard area,** there is one more rule to know before you set the scope. When improvements cost 50 percent or more of the market value of the building, without the land, they count as a substantial improvement, and the house has to be brought up to current floodplain requirements. That can mean elevating it. Your community makes the determination, and some use a lower limit or add up several years of work. Find out your flood zone before you settle on a large scope." },
        ],
      },
      {
        id: "problems",
        heading: "What can go wrong, and how to plan for it",
        blocks: [
          { p: "**Hidden conditions.** Opening walls and floors in an older house can expose water damage, termite damage or outdated wiring. Keep part of your budget in reserve, and agree in writing on how extra work is priced and approved." },
          { p: "**Changes during construction.** Even a small change can mean redoing finished work. Choose finishes before demolition." },
          { p: "**Too many decisions at once.** Ask for a list of decisions with dates for tile, fixtures, cabinets and paint, so the job does not stop while you choose." },
        ],
      },
      {
        id: "contractor",
        heading: "How to choose a contractor for a project this size",
        blocks: [
          { p: "**License.** It should be active on [myfloridalicense.com](https://www.myfloridalicense.com/portalsearches/VerifyLicensee), and the company on your contract should appear on it, as the licensee or as its business name (DBA). Ours is CGC1529180." },
          { p: "**Insurance.** Ask for certificates of liability insurance and workers' compensation." },
          { p: "**Communication.** Ask who will run the job day to day and how often you will hear from them." },
        ],
      },
      {
        id: "cost",
        heading: "What a whole house remodel costs",
        blocks: [
          { p: "Cost depends on the size of the house, how much of it changes, what is behind the walls and the finishes you choose. We give you a number after we walk through the house. [Tell us which rooms you want to change](/contact) and whether you plan to live there during the work." },
        ],
      },
    ],
    faqHeading: "Home remodeling questions",
    faqs: [
      {
        q: "Is it cheaper to remodel the whole house at once?",
        a: "It can be. Demolition, protection and cleanup happen once, and plumbing and electrical are planned together. The upfront cost is higher, so ask for a price on both routes.",
      },
      {
        q: "Can I live in the house during a whole house remodel?",
        a: "Sometimes. The work has to be split so part of the house stays usable, which usually adds time. If the kitchen and every bathroom are being remodeled, moving out is often simpler.",
      },
      {
        q: "What is the 50 percent rule?",
        a: "It applies to homes in a FEMA flood hazard area. If improvements cost 50 percent or more of the building's market value, the house has to meet current floodplain requirements, which can mean elevating it. Your community makes the determination and may use a stricter limit.",
      },
      {
        q: "Do I need an architect?",
        a: "It depends on the work. Removing a load-bearing wall may require drawings signed by an architect or an engineer. Your building department decides what your permit application needs.",
      },
      {
        q: "Do you remodel condos?",
        a: "No. We do not take on condo projects.",
      },
    ],
  },
  "outdoor-living": {
    sections: [
      {
        id: "outdoor-kitchens",
        heading: "Outdoor kitchens and summer kitchens",
        blocks: [
          { p: "In South Florida an outdoor kitchen is often called a summer kitchen. It is a cooking and eating area built into the yard or the covered patio, and it usually combines:" },
          {
            ul: [
              "A counter with cabinets or storage underneath.",
              "A built-in grill and, if you want them, a side burner, a sink, a refrigerator or an ice maker.",
              "Lighting and outlets for small appliances.",
              "A bar or a dining area next to it.",
            ],
          },
          { p: "Each appliance you add can change what has to run under the ground. A sink needs a water supply and a drain. A refrigerator and lighting need electrical circuits. A gas grill needs a gas line or a propane tank. These connections belong in the design, before any concrete is poured." },
        ],
      },
      {
        id: "decisions",
        heading: "What you decide",
        blocks: [
          { p: "**Location.** Close enough to the indoor kitchen to carry food back and forth, and placed so smoke does not blow into the house or across the dining area." },
          { p: "**Cover.** An open kitchen, one under a pergola, or one on a patio that already has a roof. Shade changes how often you will use it in summer and how much sun and rain reach the counters and appliances." },
          { p: "**Materials.** Counters and cabinet faces outside take direct sun, heavy rain and, near the coast, salt air. Ask what upkeep each option needs before you choose." },
          { p: "**Appliances.** Choose them early. Their sizes set the dimensions of the counter, and their power and gas needs set the connections." },
        ],
      },
      {
        id: "pergolas",
        heading: "Pergolas and shade structures",
        blocks: [
          { p: "A pergola gives shade over a dining area, an outdoor kitchen or part of a pool deck. We size it and place it for the way you use the space, and build it as part of the same job." },
          { p: "It stands outside through hurricane season, so how it is anchored matters as much as how it looks. The building department may ask for engineered drawings before it issues the permit." },
        ],
      },
      {
        id: "turf",
        heading: "Turf in the same plan",
        blocks: [
          { p: "We also install [artificial turf](/services/artificial-turf) between pavers, around an existing pool deck and in play areas, where natural grass is hard to keep." },
        ],
      },
      {
        id: "permits",
        heading: "Permits and HOA approval",
        blocks: [
          { p: "Outdoor projects can involve several trades at once: concrete, structure, gas, electrical and plumbing. We handle the permits and schedule the inspections as part of the job. Plumbing and electrical work is done by licensed contractors in those trades, as Florida law requires. Our [permits guide](/guides/remodeling-permits) explains how permits and inspections work in Miami-Dade, Broward and Palm Beach." },
          { p: "If your home is in a community with an HOA, the association may need to approve changes to the yard before work starts. Ask early, because its review can take longer than the permit." },
        ],
      },
      {
        id: "during",
        heading: "What happens at your house during the work",
        blocks: [
          {
            ul: [
              "**Access.** Equipment and materials come in through a side yard or the driveway. If a section of fence has to come down, ask that the quote say so and include putting it back.",
              "**Sequence.** Underground work comes first: gas, conduit, water and drains. Then the slab or pavers, then the structures, then the counters, appliances and finishes.",
              "**Irrigation and plants.** Sprinkler lines and plants in the work area may have to be moved or replaced. Point them out at the first visit so they are in the quote.",
              "**Pets and children.** The work area is a construction site. Keep them out of it while the crew is working.",
            ],
          },
        ],
      },
      {
        id: "problems",
        heading: "What can go wrong, and how to plan for it",
        blocks: [
          { p: "**A service that was forgotten.** Adding a gas line or a circuit after the pavers are down means cutting them up. List every appliance and fixture before the design is final." },
          { p: "**Water where it should not go.** New slabs and pavers change how rain runs off the yard. Slope and drainage have to be part of the plan, so water moves away from the house." },
          { p: "**Work covered too soon.** Permitted work has to stay visible until the inspector approves it. Covering it early can mean opening it up again." },
        ],
      },
      {
        id: "cost",
        heading: "What an outdoor kitchen costs",
        blocks: [
          { p: "The cost depends on the size of the space, the appliances, the structures and how much underground work the site needs. [Tell us about your project](/contact): the size of the yard and a rough idea of what you want to build." },
        ],
      },
    ],
    faqHeading: "Outdoor kitchen questions",
    faqs: [
      {
        q: "Is a summer kitchen the same as an outdoor kitchen?",
        a: "Yes. In South Florida both names describe a cooking area built outside the house, usually with a grill, a counter and storage.",
      },
      {
        q: "Do I need a permit for an outdoor kitchen or a pergola?",
        a: "Plan on one. Miami-Dade lists pergolas among the projects that need permits, and electrical, plumbing and gas work do too. Your city or county building department decides what your project requires. Our [permits guide](/guides/remodeling-permits) covers the general rules.",
      },
      {
        q: "What should I choose first?",
        a: "The appliances. Their sizes set the counter, and their power, water and gas needs set the underground work, which is the first thing built.",
      },
      {
        q: "Can you build the kitchen, the pergola and the turf together?",
        a: "Yes. They go under one contract, so the underground work, the paving and the structures are planned in the right order.",
      },
    ],
  },
};

export const permitsGuide: Guide = {
  slug: "remodeling-permits",
  name: "Remodeling Permits Guide",
  title: "Remodeling Permits in South Florida",
  description:
    "Which remodeling work needs a permit from Miami to West Palm Beach, who applies, the Notice of Commencement, inspections and license checks.",
  heading: "Remodeling permits in Miami-Dade, Broward and Palm Beach",
  lead: [
    "Most remodeling work in South Florida needs a permit, and a large project usually needs several. This guide explains which work needs one, who applies for it, what the Notice of Commencement is, which inspections to expect and how to check a contractor's license.",
    "Rules change, and each building department applies them its own way. Use this page to prepare your questions, then confirm the details for your address with the department listed at the end.",
  ],
  reviewed: "Last reviewed: December 21, 2026",
  published: "2026-12-21",
  modified: "2026-12-21",
  sections: [
    {
      id: "why",
      heading: "Why permits matter on a remodel",
      blocks: [
        { p: "Florida law makes it unlawful to construct, alter, repair or demolish a building without first obtaining a permit, unless the work is exempt (section 553.79, Florida Statutes). The permit is how the building department checks that the work meets the Florida Building Code." },
        { p: "**The date you apply decides which code applies.** The edition in effect that day governs the work for the life of the permit (section 553.73). Applications submitted on or after December 31, 2026 follow the 9th Edition (2026). Earlier applications follow the 8th Edition (2023)." },
        { p: "For you, a permit does three practical things:" },
        {
          ul: [
            "An inspector looks at the work before drywall, tile or stucco covers it.",
            "The finished work is on public record, which matters when you sell, refinance or file an insurance claim.",
            "You avoid penalties. West Palm Beach, for example, charges a penalty fee of four times the regular permit fee for work that was done without one.",
          ],
        },
      ],
    },
    {
      id: "what-needs-one",
      heading: "Which remodeling work needs a permit",
      blocks: [
        { p: "On a typical home remodel, plan on a permit for:" },
        {
          ul: [
            "**Electrical work:** new circuits, moving outlets or fixtures, a new panel.",
            "**Plumbing:** moving a sink, toilet, shower or tub, new supply or drain lines, a water heater.",
            "**Mechanical and gas:** A/C replacement, new ductwork, a gas range or gas line.",
            "**Structural work:** removing or cutting a wall or beam, new openings, additions.",
            "**Exterior doors and windows:** West Palm Beach requires a permit to replace them, and Miami-Dade includes them on its list.",
            "**Outdoor structures:** Miami-Dade also lists pergolas, gazebos, sheds and fences.",
          ],
        },
        { p: "A full [kitchen](/services/kitchen) or [bathroom](/services/bathroom) remodel almost always involves electrical and plumbing work, so expect a permit even when the room keeps the same layout. An [outdoor kitchen](/services/outdoor-living) often adds gas and a structure." },
        { h3: "What may not need a permit" },
        { p: "In West Palm Beach, painting and replacing flooring in a house do not require a permit. Replacing flooring in a condo or apartment does." },
        { p: "Since July 1, 2026, Florida law also exempts some small jobs on a single-family home valued at less than $7,500. The exemption does not cover electrical, plumbing, structural, mechanical or gas work, or property in a flood hazard area. A project cannot be split into smaller jobs to stay under the limit, and you or your contractor must request the exemption in writing (section 553.79(1)(g))." },
        { p: "If you are unsure, call the department before you start." },
        { h3: "HOA and condo approval" },
        { p: "Some associations review exterior changes in single-family communities, and condominiums usually have their own approval process. Ask for the rules early, because their review can take longer than the permit." },
      ],
    },
    {
      id: "who-applies",
      heading: "Who applies for the permit",
      blocks: [
        { p: "On a contracted project, the licensed contractor usually applies. In Miami-Dade most work requires a licensed contractor to apply for the permit and complete the work, and the owner also signs the application." },
        { p: "Florida also allows owner-builder permits on your own home (section 489.103(7)). In that case you act as your own contractor, you supervise the work on site yourself, and you appear in person to sign the application. If you sell or lease the house within one year of finishing, the law presumes you built it to sell or lease, which the exemption does not cover. The department gives you a disclosure statement with these obligations. Read it before choosing this route." },
        { p: "Complex projects need drawings. Miami-Dade notes they may have to be prepared, signed and sealed by a licensed architect or engineer. Structural changes and additions are the usual examples." },
      ],
    },
    {
      id: "notice-of-commencement",
      heading: "The Notice of Commencement",
      blocks: [
        { p: "The Notice of Commencement (NOC) is a short form, recorded with the county clerk, that tells subcontractors and suppliers who the owner and the contractor are. It is part of Florida's construction lien law, and it helps protect you from paying twice for the same work." },
        { p: "You will see two figures, and they come from different sections of the law:" },
        {
          ul: [
            "**$2,500.** A contract of $2,500 or less is exempt from most of the lien law, the NOC included (section 713.02(5)).",
            "**$5,000.** When the contract is greater than $5,000, the building department also needs a copy of the recorded NOC before the first inspection (section 713.135). Repairing or replacing an existing heating or air-conditioning system for less than $15,000 is exempt from this step.",
          ],
        },
        { p: "What to know about the form (section 713.13):" },
        {
          ul: [
            "You, the owner, have to sign it. No one else can sign for you.",
            "It is recorded before work starts, and a copy is posted at the job site.",
            "It expires one year after recording unless the form gives a different date.",
            "It has no effect if work does not start within 90 days of recording.",
            "Miami-Dade requires a separate NOC for each permit.",
          ],
        },
        { p: "Ask your contractor who prepares and records it. Two habits protect you: do not make payments after the NOC has expired, and ask for a lien waiver from the contractor, and from major subcontractors and suppliers, as you pay." },
      ],
    },
    {
      id: "inspections",
      heading: "Inspections: what to expect",
      blocks: [
        { p: "Permitted work is inspected in stages and has to stay visible until each stage is approved. On a home remodel, the usual inspections are:" },
        {
          ul: [
            "**Rough-in** for electrical, plumbing and mechanical, before walls and ceilings are closed.",
            "**Framing,** when walls or openings change.",
            "**Foundation, sheathing and roofing** on additions and exterior work.",
            "**Final** for each trade and for the building permit, when the work is complete.",
          ],
        },
        { p: "A failed rough-in delays every trade that comes after it. Ask your contractor who schedules the inspections and who will meet the inspector." },
        { h3: "How long the permit takes" },
        { p: "State law sets deadlines once the application is complete (section 553.792). For work valued at less than $15,000 on an existing single-family house, the department has 5 business days. For houses under 7,500 square feet, the limit for other residential permits is 30 business days. An incomplete application does not start the clock." },
        { p: "West Palm Beach says a residential remodel permit can be issued in about three weeks when the documents meet code. Ask your department for its current timing." },
      ],
    },
    {
      id: "license",
      heading: "How to check a contractor's license",
      blocks: [
        { p: "Florida licenses contractors through the Department of Business and Professional Regulation (DBPR). You can search any license by name or number at [myfloridalicense.com](https://www.myfloridalicense.com/portalsearches/VerifyLicensee). Two terms help you read the result:" },
        {
          ul: [
            "A **certified** contractor can work in any city or county in Florida. A **registered** contractor can work only in the local areas where they registered (section 489.105).",
            "A **general contractor** covers projects like additions, structural changes and full remodels. Electrical, plumbing, mechanical, roofing and most pool work must go to contractors licensed in those trades, unless the general contractor also holds that license (section 489.113(3)).",
          ],
        },
        { p: "Confirm that the company on your contract appears on the license, as the licensee or as its business name (DBA), and that the status is current. Ask for certificates of liability insurance and workers' compensation." },
        { p: "Florida Green Improvements is a Florida certified general contractor, license CGC1529180. You can look it up by that number." },
      ],
    },
    {
      id: "departments",
      heading: "Building departments by area",
      blocks: [
        { p: "Your permit goes to the department that covers your property's address. Inside a city, that is usually the city. In unincorporated areas, it is the county." },
        { h3: "Miami-Dade County" },
        {
          ul: [
            "[Miami-Dade County](https://www.miamidade.gov/global/economy/building/homeowners-general-permit-info.page), for unincorporated areas. If your folio number does not begin with 30, your city has its own building official.",
            "[City of Miami](https://www.miami.gov/My-Government/Departments/Building/Residential-Permit-Guide), residential permit guide.",
            "[North Miami Beach](https://www.citynmb.com/156/Building-Permits).",
          ],
        },
        { h3: "Broward County" },
        {
          ul: [
            "[Broward County](https://www.broward.org/Building), Building Code Division.",
            "[Fort Lauderdale](https://www.fortlauderdale.gov/Government/Departments/Development-Services/Permitting-Services), applications through LauderBuild.",
          ],
        },
        { h3: "Palm Beach County" },
        {
          ul: [
            "[Palm Beach County](https://discover.pbc.gov/pzb/building/Pages/Permit-Center.aspx), for unincorporated areas, applications through ePZB.",
            "[Boca Raton](https://www.myboca.us/157/Building-Permits-and-Inspections).",
            "[West Palm Beach](https://www.wpb.org/Departments/Development-Services/Building-Division/Permits-FAQ), permit questions and answers.",
          ],
        },
        { p: "For other cities, search the city's name plus \"building department\" and use the official site." },
      ],
    },
  ],
  faqHeading: "Permit questions",
  faqs: [
    {
      q: "Do I need a permit to remodel my kitchen in South Florida?",
      a: "Almost always. A kitchen remodel usually includes electrical and plumbing work. Painting alone may not need one, but check with your building department.",
    },
    {
      q: "Who pulls the permit, me or the contractor?",
      a: "On a contracted job, the licensed contractor usually applies, and you may have to sign the application as the owner. You can pull an owner-builder permit for your own home, but then you take on the contractor's responsibilities.",
    },
    {
      q: "What is a Notice of Commencement and do I need one?",
      a: "It is a form recorded with the county clerk before work starts, under Florida's lien law. Contracts of $2,500 or less are exempt. When the contract is over $5,000, the building department also needs a copy before the first inspection.",
    },
    {
      q: "What happens if work was done without a permit?",
      a: "You may have to permit it after the fact, open walls for inspection, pay penalties or remove the work. It can also make the house harder to sell or refinance.",
    },
    {
      q: "Does the new building code affect my remodel?",
      a: "It depends on the date you apply. Permit applications submitted on or after December 31, 2026 follow the 9th Edition (2026) of the Florida Building Code. If you applied earlier, the previous edition stays in effect for the life of your permit.",
    },
  ],
};
