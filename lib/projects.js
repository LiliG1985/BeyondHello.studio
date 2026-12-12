// Shared portfolio data, used by the Work page and the homepage's
// recent-work strip so project copy only has to be written once.
//
// To add a new case study: copy one of the objects below and fill it in.
// Set `featured: true` to also show it in the homepage's "Recent work"
// strip (that strip only ever shows the first 3 featured projects, so
// keep at most 3 marked `featured: true` at a time). `homeOrder` sets their
// left-to-right order in that strip (1 first).
export const PROJECTS = [
  {
    id: "dubaiphotobooths",
    name: "DPB — Dubai Photo Booths",
    tag: "Photo booths & event experiences · Dubai",
    gradient: "blue",
    image: "/images/work/dubaiphotobooths.jpg",
    href: "https://dubaiphotobooths.ae",
    featured: true,
    homeOrder: 3,
    brief:
      "DPB (Dubai Photo Booths) runs premium photo booths and event experiences across Dubai and the UAE for weddings, corporate events and brand launches, with the widest range of booths in the market — but the old site undersold that scale and didn't make it easy to actually get a quote.",
    build:
      "A warm, editorial site built around real event photography instead of stock images, with the full booth range and branding add-ons laid out clearly and a quote just one click away from anywhere on the page.",
  },
  {
    id: "novicollective",
    name: "Novi Collective",
    tag: "Model & talent agency · Dubai",
    gradient: "pink",
    image: "/images/work/novicollective.jpg",
    href: "https://www.novicollectiveagency.com",
    featured: true,
    homeOrder: 2,
    brief:
      "Novi Collective is a Dubai model and talent agency running multiple talent divisions — the Collection, Lifestyle Edit, Talent Edit and Hosts & Ambassadors among them — and needed a site as polished as the faces it represents.",
    build:
      "A moody, editorial design built around full-bleed portrait photography and a refined serif typeface, with each talent division given its own clear path so clients and talent both land exactly where they need to.",
  },
  {
    id: "greenhouse",
    name: "Greenhouse Events UAE",
    tag: "Event production · Dubai",
    gradient: "pink",
    image: "/images/work/greenhouse.jpg",
    href: "https://greenhouseeventsuae.com",
    featured: true,
    homeOrder: 1,
    brief:
      "A UAE-based production company running project management, entertainment, event coordination, venue dressing, fabrications, furniture rental, and wardrobe & costume, all under one roof. The old site buried that range behind a generic template that could have belonged to anyone.",
    build:
      "A black-and-gold, image-led design that reads more like a luxury hospitality brand than a typical services site: full-bleed photography, a portfolio gallery built to carry the weight of real event work, and a service breakdown that finally shows the full scope of what they actually run, in one glance instead of a buried dropdown menu.",
    testimonial: {
      quote:
        "Our old site was a generic template that didn't say anything about the range we actually run: event production, entertainment, venue dressing, fabrications, furniture rental, the lot. Beyond Hello rebuilt it as a black-and-gold, editorial site that finally looks like the events we produce, and shows the full picture in one scroll instead of a buried menu.",
      attribution: "Greenhouse Events UAE",
    },
  },
  {
    id: "sonkei",
    name: "Sonkei Co.",
    tag: "Apparel, nutrition & skincare · E-commerce",
    gradient: "blue",
    image: "/images/work/sonkei.jpg",
    href: "https://www.sonkei.co.com",
    featured: false,
    brief:
      "A lifestyle brand spanning three categories, apparel, nutrition, and skincare, that risked feeling like three unrelated shops sharing a logo.",
    build:
      "One editorial mood carried across all three: warm lifestyle photography, a single confident headline treatment, and navigation that lets a shopper move between categories without ever feeling like they left the brand.",
    testimonial: {
      quote:
        "Our brand spans apparel, nutrition, and skincare, and we were worried the site would feel like three different shops stitched together. Beyond Hello pulled it into one clean, editorial look that actually feels like us, and made it easy for people to move between categories without losing that. It's the first version of our site that's felt fully ours.",
      attribution: "Sonkei Co.",
    },
  },
  {
    id: "bynastasija",
    name: "By Nastasija",
    tag: "Skin & PMU studio, Dubai",
    gradient: "yellow",
    image: "/images/work/bynastasija.jpg",
    href: "https://bynastasija.com",
    featured: false,
    brief:
      "A skin and PMU studio in Dubai that wanted clients to book online without needing a call first, plus a simple place to keep consultation forms and client notes together.",
    build:
      "Booking website with deposits, consultation forms and a private client dashboard, built on the Booking & Client Management package: live availability, digital consultation forms with signatures, and a dashboard for managing every client and appointment.",
  },
  {
    id: "privatedisco",
    name: "Private Disco",
    tag: "Event experiences · UAE",
    gradient: "violet",
    image: "/images/work/privatedisco.jpg",
    href: "https://privatedisco.com/",
    featured: false,
    brief:
      "Private Disco runs talent-first event experiences across the UAE — DJs, live acts, décor and full event planning for yacht parties, villa nights, weddings and brand celebrations — and needed a site with the same high-energy, nightlife presence as the parties themselves.",
    build:
      "A site built to match that energy: bold, nightlife-driven visuals and a clear picture of the full service range, from DJs and live acts to décor and planning, so a booking enquiry is one click away.",
  },
  {
    id: "macmelt",
    name: "Mac & Melt",
    tag: "Loaded mac & cheese · Sale, UK",
    gradient: "yellow",
    image: "/images/work/macmelt.jpg",
    href: "https://www.macandmelt.co.uk/",
    featured: false,
    brief:
      "Mac & Melt is a loaded mac & cheese brand in Sale, UK (est. 2024) — classic three-cheese through to a viral Caribbean-inspired curry goat pie — selling through preorder, catering and wholesale, and needed a site that could carry all three without the food getting lost in menus and forms.",
    build:
      "A bold, retro-illustrated site built around the brand's own gold-and-teal identity, with big, appetite-driving food photography up front and preorder, catering and wholesale each given their own clear path, so however someone wants to order, it's one tap away.",
  },
];
