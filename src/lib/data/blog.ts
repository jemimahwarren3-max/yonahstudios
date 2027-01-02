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
    slug: "brand-identity-vs-logo",
    title: "Brand Identity vs Logo: What You Are Actually Paying For",
    description:
      "A logo is one piece of a brand identity. Here is what a full identity includes, why it matters for small businesses, and how to tell which one you need.",
    publishedAt: "2027-01-02",
    category: "Brand Identity",
    readingTime: "5 min read",
    intro:
      "Many business owners ask for a logo when what they really want is to look like a business people trust. A logo helps, but on its own it rarely does that job. Here is the difference between a logo and a brand identity, and how to decide which one your business needs right now.",
    sections: [
      {
        heading: "A logo is a mark. An identity is a system.",
        body: [
          "A logo is the symbol or wordmark that stands for your business. It goes on your sign, your profile picture and your invoices.",
          "A brand identity is the whole visual system around that mark: the colours, the fonts, the way photos look, the layouts you use and the tone of your words. It is what makes a post, a flyer and a website all feel like they came from the same business, even before anyone reads the name.",
        ],
      },
      {
        heading: "What a full brand identity usually includes",
        list: [
          "A main logo, plus simpler versions for small spaces like profile pictures and favicons",
          "A colour palette, with clear rules for which colour does what",
          "One or two typefaces, with sizes for headings and body text",
          "A photo and image style, so every picture feels like part of the same world",
          "Templates for the things you make most, such as social posts, flyers and price lists",
          "A short guide that shows how to use all of it, and how not to",
        ],
      },
      {
        heading: "Why a logo alone often falls short",
        body: "Without an identity, every new flyer or post gets designed from scratch, often by different people. Colours drift, fonts change and the business starts to look different everywhere it appears. Customers notice that, even if they cannot say why, and it quietly lowers their trust.",
      },
      {
        heading: "When a logo is enough for now",
        body: "If you are just testing an idea, selling at a market stall or still deciding what the business will become, a clean logo and two colours can carry you for a while. Keep it simple, use it the same way everywhere, and plan a full identity once the business is steady.",
      },
      {
        heading: "When you need the full identity",
        body: "If you are raising prices, moving into a more premium market, opening a second branch, launching a website or spending money on ads, you need the full system. Each of those moments puts your brand in front of people who do not know you yet, and the identity is what makes them take you seriously.",
      },
      {
        heading: "Questions to ask a designer",
        list: [
          "Will I get versions of the logo for light and dark backgrounds and for small sizes?",
          "Will you give me the colour codes and font names in writing?",
          "Are social media and print templates part of the work?",
          "Will I own the final files, in formats I can use and share?",
          "How many rounds of changes are included?",
        ],
      },
    ],
    cta: "Request a consultation about building a brand identity that fits where your business is going.",
  },
  {
    slug: "facebook-ads-likes-but-no-customers",
    title: "Why Your Facebook Ads Get Likes but No Customers",
    description:
      "Paying for Facebook and Instagram ads that bring likes but no sales? Here are the usual causes, from the wrong objective to slow replies, and how to fix each one.",
    publishedAt: "2027-01-01",
    category: "Content & Social",
    readingTime: "6 min read",
    intro:
      "You put money behind an ad, the likes roll in, and the phone stays quiet. It is one of the most common frustrations for small businesses on Facebook and Instagram. The good news is that the cause is usually one of a handful of fixable problems. Here they are, in the order we check them.",
    sections: [
      {
        heading: "You asked for likes, so you got likes",
        body: [
          "When you set up an ad, Meta asks you to choose an objective, such as awareness, traffic, engagement, leads or sales. The system then goes looking for the people most likely to do exactly that. If you chose engagement, it finds people who like and comment, and those are often not the people who buy.",
          "If your customers contact you on WhatsApp or Messenger, choose an objective built for messages or leads. If you sell online, choose traffic or sales. Boosting a post straight from your page is quick, but check which result the boost is aiming for before you pay.",
        ],
      },
      {
        heading: "The ad does not say what to do next",
        body: "A beautiful image with no clear next step gets admired and scrolled past. Every ad should answer three questions in the first line: what it is, why it matters to the person seeing it, and what to do now. Then use a button that matches that action, such as Send message, Book now or Shop now.",
      },
      {
        heading: "The design looks like everyone else's",
        body: "People decide in a second whether a business looks trustworthy. Stock photos, crowded text and clashing colours make an ad feel cheap, even when the offer is good. Use your own photos where you can, keep text short and large, and make every ad look like it came from the same brand.",
      },
      {
        heading: "The audience is too wide or too narrow",
        body: "An audience of everyone in the country spreads your budget thin. An audience squeezed down to a tiny interest group can stop the ad from learning. Start with the places you actually serve and the age range that actually buys from you, then let the results guide your next change.",
      },
      {
        heading: "The click lands somewhere confusing",
        body: "Follow your own ad as a customer would. If the button opens a website that is slow on a phone, a page with no prices or booking details, or a WhatsApp chat with no greeting, people give up. Make the first screen they land on answer the question the ad raised.",
      },
      {
        heading: "Replies come too late",
        body: "Someone who messages after seeing an ad is at their most interested in that moment. If the reply comes the next day, they have usually moved on to a competitor. Set up a greeting message and quick replies, and make sure someone checks messages often while the ad is running.",
      },
      {
        heading: "You are measuring the wrong number",
        body: "Cost per like tells you very little. Track cost per message, cost per lead or cost per sale instead, and compare it with what a new customer is worth to you. An ad with fewer likes can still be your best ad if it brings in paying customers.",
      },
      {
        heading: "A quick check before your next ad",
        list: [
          "Is the objective set to messages, leads, traffic or sales, not engagement?",
          "Does the first line say what it is and what to do next?",
          "Does the design look like your brand, with your own photos?",
          "Is the audience set to the places and people you actually serve?",
          "Does the click land somewhere that answers the customer's question?",
          "Is someone ready to reply to messages quickly?",
        ],
      },
    ],
    cta: "Request a consultation and we will review your ads and social pages with you.",
  },
  {
    slug: "plan-a-month-of-social-media-posts",
    title: "How to Plan a Month of Social Media Posts in One Afternoon",
    description:
      "Plan four weeks of posts in one sitting: pick one goal, set content pillars, mark the dates that matter, batch the work and leave room for real moments.",
    publishedAt: "2026-12-31",
    category: "Content & Social",
    readingTime: "5 min read",
    intro:
      "Most businesses post when they remember, which usually means posting least in the busiest weeks, exactly when customers are paying attention. A month plan fixes that. It takes about one afternoon the first time, and it gets faster every month after. Here is how to do it.",
    sections: [
      {
        heading: "Start with one goal for the month",
        body: "Pick the single thing you most want from social media this month: more bookings, more walk-ins, more enquiries for one service, or more people on your WhatsApp list. Every post in the plan should move people one step closer to it. If a post idea does not, save it for another month.",
      },
      {
        heading: "Choose three or four content pillars",
        body: [
          "Pillars are the few themes you come back to every week. For a restaurant they might be the food, the people behind it, customer moments and offers. For a salon they might be results, tips, the team and booking reminders.",
          "Pillars stop you staring at a blank screen, because each week you are only filling a few slots you already know.",
        ],
      },
      {
        heading: "Mark the dates that matter",
        body: "Open a calendar and mark the dates your customers care about: month-end paydays, school holidays, public holidays, local events and your own launches or price changes. Put your strongest posts in the days just before those dates, when people are deciding where to spend.",
      },
      {
        heading: "Set a rhythm you can keep",
        body: [
          "Three good posts a week beat seven rushed ones. Choose a rhythm you can hold for the whole month, for example a reel on Monday, a photo post on Wednesday and an offer or reminder on Friday, with stories on the days in between.",
          "Write the rhythm down as a simple grid, with dates down the side and pillars across the top, and fill one square per post.",
        ],
      },
      {
        heading: "Batch the work",
        body: "Doing each kind of task in one go is what makes a month fit into an afternoon:",
        list: [
          "Write all the captions in one sitting, each ending with one clear next step",
          "Take or gather all the photos in one session, in the same light and style",
          "Design every graphic from the same templates so the month looks like one brand",
          "Film the month's short videos in a single morning",
        ],
      },
      {
        heading: "Leave room for what happens",
        body: "Keep one slot a week open for something you cannot plan: a kind message from a customer, a full house on Saturday, new stock arriving. Real moments often do best because they feel current.",
      },
      {
        heading: "Review before you plan the next month",
        body: "At month-end, look at which posts brought messages, calls or visits, not only likes. Do more of what worked, drop what did not, and build the next plan from there.",
      },
    ],
    cta: "Request a consultation and plan your next month of content with us.",
  },
  {
    slug: "what-social-media-management-includes",
    title: "Social Media Management: What It Includes and What to Ask",
    description:
      "Thinking of handing your business pages to someone else? Here is what social media management should cover, what to ask first, and the signs it is working.",
    publishedAt: "2026-12-30",
    category: "Content & Social",
    readingTime: "6 min read",
    intro:
      "Most business owners know they should post more. Few have the time to plan it, design it, write it, answer every comment and then check whether any of it brought in a customer. That is the work a social media manager takes off your hands. Here is what it should cover, so you know what you are paying for and what to ask before you agree to anything.",
    sections: [
      {
        heading: "Planning comes before posting",
        body: [
          "Good management starts with a monthly plan, not a daily scramble. The plan says what you want people to do after they see a post (call, book, visit, buy), the topics you will post about, and the dates that matter to your customers, such as school holidays, month-end paydays, the festive season and your own launches.",
          "If someone offers to start posting tomorrow without asking about your customers or your goals, they are offering activity, not management.",
        ],
      },
      {
        heading: "Design that looks like one brand",
        body: "Your page is often the first place a customer judges you. Every post should look like it came from the same business: the same colours, the same type and the same tone of voice. A good manager builds a small set of templates for your brand and uses them every week, so your page looks just as considered on the hundredth post as on the first.",
      },
      {
        heading: "Captions people actually read",
        body: "A good caption answers the question a customer is already asking. What is it, what does it cost, where do I get it, and what do I do next? Every post should end with one clear next step, such as a WhatsApp link, a booking link or a phone number.",
      },
      {
        heading: "Replying to comments and messages",
        body: "Social media is a conversation. A customer who asks a question in the comments and hears nothing back usually buys somewhere else. Ask who will reply to comments and direct messages, how quickly, and what happens when a question needs you personally, like a custom quote or a complaint.",
      },
      {
        heading: "Reels and short video",
        body: "Short video now reaches more people on Instagram, Facebook and TikTok than still images do. You do not need a film crew to start. A phone, good light and a clear idea of what to film each week is enough. A manager should tell you what to film, or come and film it, and then edit it into something worth watching to the end.",
      },
      {
        heading: "Reports that tell you something",
        body: "A monthly report should show more than likes. Ask for the numbers that connect to money: messages received, calls, link clicks, and the bookings or sales you can trace back to a post. Then ask what will change next month because of those numbers.",
      },
      {
        heading: "Questions to ask before you hire",
        list: [
          "Can I see pages you manage now, and what changed for those businesses?",
          "Who keeps the page logins and the design files if we stop working together?",
          "How many posts, stories and reels are included each month?",
          "Do you write the captions and reply to messages, or only design?",
          "Will I see and approve posts before they go out?",
          "Is paid advertising included, and is the ad budget separate from your fee?",
        ],
      },
      {
        heading: "Signs it is working",
        body: "In the first month you should see a page that looks finished and consistent. By the second and third month you should see more messages and enquiries, not only more likes. If after three months nobody can point to a single customer who came from social media, it is time to ask why.",
      },
    ],
    cta: "Request a consultation about how your brand shows up on social media.",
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
    cta: "Request a consultation about how your brand shows up on WhatsApp and social.",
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
    cta: "Request a consultation about how your brand shows up on Google.",
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
