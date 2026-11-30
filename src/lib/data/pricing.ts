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
    title: "Graphic Design & Branding",
    blurb: "Professional design for the pieces your business uses every day.",
    cta: "Start a branding project",
    items: [
      { name: "Logo design", price: "From $20" },
      { name: "Company profile (PDF)", price: "From $50" },
      { name: "Flyer / poster design", price: "From $10" },
      { name: "Business card design", price: "From $10" },
      { name: "Banner design", price: "From $10" },
      { name: "Receipt book design", price: "From $5" },
      { name: "Pitch deck (up to 10 slides)", price: "From $50" },
    ],
  },
  {
    slug: "web",
    title: "Website Design & Development",
    blurb: "Fast, responsive websites built to turn visitors into enquiries.",
    cta: "Start a website project",
    items: [
      { name: "Landing page (1 page)", price: "From $80" },
      { name: "Brochure website (3–4 pages)", price: "From $150" },
      { name: "Full website (7–10 pages)", price: "From $250" },
      { name: "Premium website", price: "From $500", note: "Custom design, advanced functionality and premium build quality." },
      { name: "Google Business Profile setup", price: "From $20" },
    ],
  },
  {
    slug: "social",
    title: "Social Media",
    blurb: "Coordinated monthly content, or fully managed for you.",
    cta: "Start with social",
    items: [
      { name: "Social media page setup", price: "From $25" },
      {
        name: "Content creation",
        price: "From $45",
        note: "/month: graphics, captions & a monthly content calendar. You publish.",
      },
      {
        name: "Full social media management",
        price: "From $80",
        note: "/month: content, scheduling, publishing, basic engagement & a monthly report.",
      },
    ],
  },
  {
    slug: "uiux",
    title: "UI/UX Design",
    blurb: "Figma-first interface design for apps, dashboards and digital products.",
    cta: "Start a UI/UX project",
    items: [
      { name: "Wireframes (up to 5 screens)", price: "From $80", note: "Low-fidelity layouts to map out your user flows before visual design." },
      { name: "Mobile app UI design (up to 10 screens)", price: "From $200", note: "High-fidelity, pixel-perfect screens ready for development." },
      { name: "Web app / dashboard UI design", price: "From $250", note: "Data-rich interfaces and admin panels designed for clarity and efficiency." },
      { name: "Figma prototype (clickable)", price: "From $80", note: "Fully linked screens so you can demo the product before it's built." },
      { name: "UI kit / component library", price: "From $200", note: "Reusable component system aligned to your brand." },
      { name: "Full UI/UX project (research → final UI)", price: "From $400", note: "End-to-end: user research, wireframes, UI design, prototype and dev handoff." },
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
