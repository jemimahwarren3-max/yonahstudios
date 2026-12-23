export type Service = {
  slug: "branding" | "web" | "seo" | "ads" | "social" | "content" | "uiux";
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  accent: string; // hex, for section theming
};

export const services: Service[] = [
  {
    slug: "social",
    number: "01",
    title: "Social Media Direction",
    short: "Art-directed social media for premium brands in Zimbabwe, South Africa and remotely: strategy, monthly brand editorial, content days, community care and reporting.",
    description:
      "We set the visual system and voice for your channels, then art-direct and run them every month: posts, stories, Reels, seasonal campaigns and replies, each approved by you before it goes out.",
    deliverables: [
      "Social strategy and channel plan",
      "Visual system and post templates",
      "Monthly brand editorial and stories",
      "Reels edited from your footage",
      "Content days with a named photographer",
      "Seasonal campaigns and launches",
      "Community care",
      "Paid social management",
      "Monthly report and review",
    ],
    accent: "#b2546a",
  },
  {
    slug: "branding",
    number: "02",
    title: "Brand Strategy & Rebranding",
    short: "Logo design and branding for businesses in Zimbabwe and South Africa: identities that feel considered and premium.",
    description:
      "We study your business and rebuild your identity: logo, colours, typography, and a brand guide your team can use.",
    deliverables: [
      "Logo design",
      "Brand identity systems",
      "Colour & typography guides",
      "Business cards",
      "Flyers & posters",
      "Company profiles",
      "Banners",
      "Pitch decks",
    ],
    accent: "#c2683f",
  },
  {
    slug: "web",
    number: "03",
    title: "Website Design, Build & Rebuild",
    short: "Website design in Zimbabwe and South Africa: beautiful, fast sites that turn visitors into enquiries.",
    description:
      "New websites and full rebuilds, from landing pages and business sites to multi-page company sites and online stores. Built to load fast and work well on phones.",
    deliverables: [
      "Landing pages",
      "Business & brochure websites",
      "Multi-page corporate websites",
      "Ecommerce stores",
      "Responsive mobile experiences",
      "Google Business Profile setup",
    ],
    accent: "#4f6652",
  },
  {
    slug: "seo",
    number: "04",
    title: "SEO",
    short: "Keyword research, on-page optimisation and technical fixes so customers searching on Google can find you.",
    description:
      "Keyword research, on-page optimisation, and technical fixes, so customers searching on Google can find you.",
    deliverables: [
      "Keyword research",
      "On-page optimisation",
      "Technical SEO audit & fixes",
      "Meta titles & descriptions",
      "Schema markup",
      "Google Search Console setup",
    ],
    accent: "#2a7a5a",
  },
  {
    slug: "ads",
    number: "05",
    title: "Paid Advertising",
    short: "Paid campaigns on Meta, Google & TikTok — planned, set up, run and optimised, with clear reporting on what each campaign brings in.",
    description:
      "We plan, set up, run and optimise paid campaigns on Meta, Google & TikTok, and report on what each campaign brings in.",
    deliverables: [
      "Campaign strategy & planning",
      "Meta (Facebook & Instagram) ads",
      "Google ads",
      "TikTok ads",
      "Ad creative design",
      "Monthly performance reports",
    ],
    accent: "#3a5f9a",
  },
  {
    slug: "content",
    number: "06",
    title: "Content Creation",
    short: "Posts, flyers, posters and short videos for your campaigns and seasonal promotions.",
    description:
      "Posts, flyers, posters and short videos for your campaigns and seasonal promotions.",
    deliverables: [
      "Social media posts",
      "Flyers & posters",
      "Short-form video",
      "Seasonal campaign assets",
      "Email graphics",
      "Promotional banners",
    ],
    accent: "#9a6b2a",
  },
  {
    slug: "uiux",
    number: "07",
    title: "UI/UX Design",
    short: "User interface and experience design for apps, dashboards, and digital products — Figma-first, ready to hand off to any developer.",
    description:
      "Wireframes, user flows, app screens and web dashboards, designed in Figma.",
    deliverables: [
      "Wireframes & user flows",
      "Mobile app UI design",
      "Web app & dashboard UI",
      "Figma prototypes",
      "UI kits & component libraries",
      "Developer-ready design handoff",
    ],
    accent: "#6b5b8b",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    text: "We get to know your business, your customers and what you want to achieve.",
  },
  {
    number: "02",
    title: "Create",
    text: "We develop the design, strategy or website, crafted around your goals.",
  },
  {
    number: "03",
    title: "Refine",
    text: "We review your feedback together and make the agreed revisions.",
  },
  {
    number: "04",
    title: "Deliver",
    text: "We hand over the finished, polished digital work, ready to use.",
  },
];
