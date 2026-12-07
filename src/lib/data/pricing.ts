export type PriceItem = { name: string; price: string; note?: string };
export type PriceGroup = {
  slug: string;
  title: string;
  blurb: string;
  items: PriceItem[];
  cta: string;
};

export const pricingGroups: PriceGroup[] = [
  {
    slug: "branding",
    title: "Brand & Print",
    blurb: "Design for the pieces your business uses every day — from $5 to $50.",
    cta: "Start a branding project",
    items: [
      { name: "Receipt book design", price: "From $5" },
      { name: "Flyer / poster design", price: "From $10" },
      { name: "Business card design", price: "From $10" },
      { name: "Banner design", price: "From $10" },
      { name: "Logo design", price: "From $20" },
      { name: "Company profile (PDF)", price: "From $50" },
      { name: "Pitch deck (up to 10 slides)", price: "From $50" },
    ],
  },
  {
    slug: "social",
    title: "Content & Social",
    blurb: "Get set up on social, WhatsApp and Google — then stay active — from $15.",
    cta: "Start with social",
    items: [
      { name: "WhatsApp Business setup", price: "From $15" },
      { name: "Social media page setup", price: "From $25" },
      { name: "Google Business Profile setup", price: "From $20" },
      {
        name: "Monthly content creation",
        price: "From $45",
        note: "/month: designed graphics, captions & content calendar. You publish.",
      },
      {
        name: "Full social media management",
        price: "From $80",
        note: "/month: content, scheduling, publishing, basic engagement & monthly report.",
      },
    ],
  },
  {
    slug: "web",
    title: "Web Presence",
    blurb: "Mobile-first websites that show up on Google — from $80 to $250+.",
    cta: "Start a website project",
    items: [
      { name: "Landing page (1 page)", price: "From $80" },
      { name: "Brochure website (3–4 pages)", price: "From $150" },
      { name: "Full website (7–10 pages)", price: "From $250" },
      { name: "Premium website", price: "From $500", note: "Custom design, advanced functionality and premium build quality." },
    ],
  },
];

export const pricingConditions = [
  "Domain registration and hosting are charged separately where applicable.",
  "Paid advertising spend (e.g. boosting posts) is not included.",
  "Printing and physical production are quoted separately.",
  "Photography and filming are not included. You supply photos and raw footage digitally.",
  "Larger or combined projects can receive a custom quotation.",
];

export const inclusions = {
  contentCreation: {
    title: "Content creation: what's included",
    items: [
      "Designed graphics for your posts",
      "Written captions",
      "A monthly content calendar",
      "You publish the content yourself",
    ],
  },
  fullManagement: {
    title: "Full management: what's included",
    items: [
      "Everything in content creation",
      "Scheduling and publishing for you",
      "Basic engagement (replies & comments)",
      "A monthly performance report",
    ],
  },
};
