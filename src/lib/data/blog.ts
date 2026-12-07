export type BlogSection = {
  heading: string;
  body?: string | string[];
  list?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string; // ISO date
  category: string;
  readingTime: string;
  intro: string;
  sections: BlogSection[];
  cta: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-much-does-a-website-cost-in-zimbabwe",
    title: "How Much Does a Website Cost in Zimbabwe?",
    description:
      "A clear pricing breakdown for websites in Zimbabwe in 2026 — from a one-page landing page to a full business site. No jargon, no surprises.",
    publishedAt: "2026-12-07",
    category: "Web Presence",
    readingTime: "5 min read",
    intro:
      "A website in Zimbabwe costs between $80 and $500+ depending on what you need. A landing page starts at $80. A full business website starts at $250. Here is exactly what determines the price — and what you actually need.",
    sections: [
      {
        heading: "The three website types and what they cost",
        body: "Most Zimbabwe businesses need one of three things. Here is what each one costs and what it includes.",
        list: [
          "Landing page (1 page): from $80 — your business name, what you do, your contact details, and a call to action. Good for trades, freelancers, and businesses that just need to be findable.",
          "Brochure website (3–4 pages): from $150 — a Home, About, Services, and Contact page. The right choice for most small businesses.",
          "Full website (7–10 pages): from $250 — everything above plus a blog, individual service pages, a gallery, and more. Best for businesses that want to rank on Google for multiple search terms.",
        ],
      },
      {
        heading: "What is NOT included in those prices",
        body: "These are always charged separately, by any honest designer:",
        list: [
          "Domain name — the .com or .co.zw address (usually $10–$20/year)",
          "Web hosting — where the site lives online ($5–$30/month depending on the provider)",
          "Photography — if you need professional photos of your business or products",
          "Stock images — if you need licensed photos beyond free options",
        ],
      },
      {
        heading: "What makes a website cost more?",
        body: "Four things push the price up:",
        list: [
          "An online shop (e-commerce) — taking payments online adds complexity and cost",
          "Custom design from scratch — a one-of-a-kind design takes more time than working from a template",
          "Many pages — a 20-page site takes more work than a 5-page site",
          "Special features — booking systems, member logins, calculators, and similar tools",
        ],
      },
      {
        heading: "What about free website builders like Wix or Squarespace?",
        body: [
          "You can build a basic site yourself using Wix, Squarespace, or WordPress.com for free or close to it. If you are on a very tight budget, that is a reasonable starting point.",
          "The tradeoff: free and low-cost builders are slower to load, harder to rank on Google, and look similar to thousands of other sites. A professionally built site is faster, more memorable, and built to rank — which matters once you want customers to find you.",
        ],
      },
      {
        heading: "Is a website worth the money for a Zimbabwe business?",
        body: [
          "Yes — if people are searching for what you sell. A plumber in Harare, a caterer in Bulawayo, a printing company in Gweru: all of these have people searching for them on Google right now. A website means you show up. No website means you do not.",
          "The return on investment is straightforward: one new client from an online enquiry usually covers the cost of the site.",
        ],
      },
      {
        heading: "How to get a quote",
        body: "The fastest way is to message us on WhatsApp with a brief description of your business and what you want. We respond the same day and give you a clear price before any work begins.",
      },
    ],
    cta: "Get a website quote on WhatsApp",
  },
  {
    slug: "how-to-set-up-whatsapp-business-in-zimbabwe",
    title: "How to Set Up WhatsApp Business in Zimbabwe",
    description:
      "A step-by-step guide to setting up WhatsApp Business for your Zimbabwe business in under an hour — catalogue, auto-replies, business hours and all.",
    publishedAt: "2026-12-07",
    category: "Content & Social",
    readingTime: "6 min read",
    intro:
      "WhatsApp Business is free, takes under an hour to set up, and immediately makes your business easier to find and contact. It is the single fastest win for most Zimbabwe businesses. Here is exactly how to do it.",
    sections: [
      {
        heading: "What is WhatsApp Business and why does it matter?",
        body: [
          "WhatsApp Business is a separate app from regular WhatsApp, designed for businesses. It gives you a business profile with your name, logo, address, website, and opening hours — all visible to customers before they even send a message.",
          "In Zimbabwe, WhatsApp is how most people communicate. Having a WhatsApp Business account means customers can find your details, see your services, and message you directly. Many businesses in Zimbabwe get more enquiries through WhatsApp than through any other channel.",
        ],
      },
      {
        heading: "Step 1: Download the app",
        body: "Search for WhatsApp Business in the Google Play Store (Android) or Apple App Store (iPhone). It is free. Install it. You will need a phone number that is not already registered on personal WhatsApp — a second SIM or a landline works.",
      },
      {
        heading: "Step 2: Set up your business profile",
        body: "Once you open the app, go to Settings → Business tools → Business profile. Fill in:",
        list: [
          "Business name — use your real business name, exactly as customers know it",
          "Category — choose the one closest to what you do (e.g. Shopping & Retail, Food & Grocery, Professional Services)",
          "Description — 2–3 sentences about what you do and who you serve",
          "Address — your physical address or service area",
          "Business hours — set your actual working hours",
          "Email — your business email address",
          "Website — your website URL if you have one",
        ],
      },
      {
        heading: "Step 3: Set up auto-replies",
        body: "Go to Settings → Business tools. Set these three:",
        list: [
          "Away message — sent automatically when someone messages outside your hours. Example: 'Thanks for reaching out to [Business Name]. We are currently closed but will reply as soon as we open. Our hours are Mon–Fri, 8am–5pm.'",
          "Greeting message — sent to new customers the first time they message you. Example: 'Hi! Welcome to [Business Name]. We'll be with you shortly. How can we help?'",
          "Quick replies — shortcuts for messages you send often (e.g. type '/price' to send your price list, '/hours' to send your opening times)",
        ],
      },
      {
        heading: "Step 4: Create a product catalogue",
        body: "Go to Settings → Business tools → Catalogue. Add your services or products with a name, description, price, and a photo. Customers can browse your catalogue directly in WhatsApp before they message you — this significantly reduces back-and-forth.",
      },
      {
        heading: "Step 5: Share your WhatsApp Business link",
        body: [
          "Every WhatsApp Business account has a direct link: wa.me/[your number]. For a Zimbabwe number +263 77 123 4567 it would be wa.me/263771234567.",
          "Put this link on your website, in your Instagram bio, on your Facebook page, and on printed flyers. Anyone who taps it goes straight to a chat with your business.",
        ],
      },
      {
        heading: "What to do after setup",
        body: "The setup takes under an hour. After that, the most important habit is responding quickly. Customers in Zimbabwe often message multiple businesses at once — the first to reply usually gets the job.",
      },
    ],
    cta: "Need help setting up WhatsApp Business? We set it up for you from $15.",
  },
  {
    slug: "why-your-zimbabwe-business-needs-google-business-profile",
    title: "Why Your Zimbabwe Business Needs a Google Business Profile",
    description:
      "Google Business Profile is free and puts your business on Google Maps and local search results. Here is why it matters and how to set it up for your Zimbabwe business.",
    publishedAt: "2026-12-07",
    category: "Content & Social",
    readingTime: "5 min read",
    intro:
      "A Google Business Profile is free and takes about 30 minutes to set up. It puts your business on Google Maps and in local search results so that when someone searches for what you do in your area, your business appears. Most Zimbabwe businesses do not have one — which means less competition for the ones that do.",
    sections: [
      {
        heading: "What is a Google Business Profile?",
        body: [
          "When you search for 'restaurant in Harare' or 'electrician in Bulawayo', the businesses that appear in the map at the top of the results page are there because they have a Google Business Profile (formerly called Google My Business).",
          "Your profile shows your business name, phone number, address, opening hours, website, photos, and customer reviews — all visible directly in Google Search and Google Maps before the customer even visits your website.",
        ],
      },
      {
        heading: "Why it matters more in Zimbabwe",
        body: [
          "In Zimbabwe, most people search for local services on their phone. They type what they need and their location into Google. If your business is not on Google, you do not exist to those customers — no matter how good your work is.",
          "The good news: most Zimbabwe businesses have not claimed their Google Business Profile yet. That means less competition. Setting yours up now is one of the fastest ways to get ahead.",
        ],
      },
      {
        heading: "What you get with a Google Business Profile",
        list: [
          "Your business appears on Google Maps",
          "You show up in 'near me' searches",
          "Customers can call you directly from the search result",
          "Customers can get directions to your location",
          "You can collect Google reviews (which rank you higher)",
          "You can post updates, offers, and photos",
          "Google shows your opening hours so customers know when to visit",
          "It is completely free",
        ],
      },
      {
        heading: "How to set it up",
        body: "Go to business.google.com and sign in with a Google account. Search for your business name. If it already exists, claim it. If it does not, create it. Then:",
        list: [
          "Choose the most accurate business category",
          "Add your full address or, if you work from home, set a service area instead",
          "Add your phone number and website",
          "Set your business hours",
          "Upload at least 5 photos — your logo, your work, your space if you have one",
          "Write a business description (up to 750 characters) using the words your customers would search for",
        ],
      },
      {
        heading: "Verification",
        body: "Google will ask you to verify your business. The most common method is a postcard sent to your address with a code. It arrives in 1–2 weeks. Until you verify, your profile exists but is not fully active — so request verification immediately after setup.",
      },
      {
        heading: "How to rank higher on Google Maps",
        body: "Three things move you up the Google Maps rankings:",
        list: [
          "Reviews — ask every happy customer to leave a Google review. Five genuine reviews will put you above most competitors in Zimbabwe who have none.",
          "Posting regularly — posting a photo or update to your profile every week tells Google your business is active",
          "Complete profile — businesses with every field filled in rank higher than those with empty profiles",
        ],
      },
      {
        heading: "How often should you check it?",
        body: "Check your profile once a week. Reply to any new reviews (positive or negative), post a photo of recent work, and update your hours if anything changes. It takes 10 minutes a week and compounds into real visibility over time.",
      },
    ],
    cta: "We set up and optimise Google Business Profiles for Zimbabwe businesses from $20.",
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
