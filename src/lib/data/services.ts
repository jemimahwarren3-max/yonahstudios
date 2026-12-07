export type Service = {
  slug: "branding" | "web" | "social";
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  accent: string; // hex, for section theming
};

export const services: Service[] = [
  {
    slug: "branding",
    number: "01",
    title: "Brand & Print",
    short: "Logo design and brand identity for businesses in Zimbabwe: print-ready pieces that make your business look the part from day one.",
    description:
      "We design the pieces your business uses every day — from the logo and colour story to business cards, flyers, company profiles and pitch decks. Consistent, considered, and made to work everywhere your customers meet you.",
    deliverables: [
      "Logo design",
      "Brand identity systems",
      "Business cards",
      "Flyers & posters",
      "Banners",
      "Receipt book designs",
      "Company profiles",
      "Pitch decks",
    ],
    accent: "#c2683f",
  },
  {
    slug: "social",
    number: "02",
    title: "Content & Social",
    short: "Social media management in Zimbabwe: coordinated content, WhatsApp Business and Google Business setup so people can find and trust your brand.",
    description:
      "We set up your social pages, WhatsApp Business and Google Business Profile, then keep them active with content that looks like a brand — not just posts. Available as monthly content creation or full management.",
    deliverables: [
      "Social media page setup",
      "WhatsApp Business setup",
      "Google Business Profile setup",
      "Monthly content creation",
      "Instagram & Facebook posts",
      "Stories & Reels covers",
      "Caption & hashtag strategy",
      "Full social media management",
    ],
    accent: "#b2546a",
  },
  {
    slug: "web",
    number: "03",
    title: "Web Presence",
    short: "Website design in Zimbabwe: fast, mobile-first sites that show up on Google and turn visitors into enquiries.",
    description:
      "We design and build responsive websites that load quickly and look professional — from single landing pages to full brochure sites. Every site is built for Google from day one: clean structure, clear calls to action, and fast on every device.",
    deliverables: [
      "Landing pages",
      "Brochure websites",
      "Full business websites",
      "Mobile-first responsive design",
      "SEO-ready structure",
      "Google Business Profile setup",
    ],
    accent: "#4f6652",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Brief",
    text: "We learn about your business, your customers and the result you want.",
  },
  {
    number: "02",
    title: "Create",
    text: "We build the brand, content or website, crafted around your goals.",
  },
  {
    number: "03",
    title: "Publish",
    text: "We hand it over ready to go — on your channels, in your hands.",
  },
  {
    number: "04",
    title: "Get found",
    text: "With Google, social and WhatsApp all working together, the right people find you.",
  },
];
