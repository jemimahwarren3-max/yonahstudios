/**
 * Yonah Studios portfolio: the single list every gallery on the site reads.
 *
 * HOW TO ADD A NEW PIECE (see docs/ADDING-WORK.md for the full guide)
 * 1. Export the design from Canva as JPG (1200 x 1600 is ideal; any 3:4 works).
 * 2. Save it as  public/portfolio/<slug>.jpg  (lowercase, words joined by "-").
 * 3. Add an entry at the TOP of the `portfolio` list below with today's date
 *    in `added`. Newest pieces appear first everywhere on the site.
 * 4. Set `featured: true` to also show it on the home page (keep about 8).
 *
 * Brands shown are original studio concepts unless `client` says otherwise.
 */

export const portfolioCategories = [
  "Identity & Packaging",
  "Campaigns",
  "Editorial",
  "Digital",
  "Posters & Social",
  "Music & Film",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export type PortfolioPiece = {
  /** URL name and image file name: public/portfolio/<slug>.jpg */
  slug: string;
  /** Title shown under the image. */
  title: string;
  /** The (concept) brand or subject the piece is for. */
  brand: string;
  category: PortfolioCategory;
  /** One or two sentences about the idea behind the piece. */
  note: string;
  /** Date the piece went on the site, YYYY-MM-DD. Newest shows first. */
  added: string;
  /** Show on the home page. */
  featured?: boolean;
  /** Set when the piece was made for a real, paying client. */
  client?: boolean;
  /** Image size in pixels. Leave out for the standard 1200 x 1600. */
  width?: number;
  height?: number;
};

const raw: PortfolioPiece[] = [
  /* ---------------- Identity & Packaging ---------------- */
  {
    slug: "sunbird-cacao",
    title: "Sunbird Cacao",
    brand: "Sunbird Cacao",
    category: "Identity & Packaging",
    note: "Chocolate wrappers painted with sunbirds and msasa blooms, in jewel colours that stand out on any shelf.",
    added: "2026-12-23",
    featured: true,
  },
  {
    slug: "baobab-fizz",
    title: "Baobab Fizz",
    brand: "Baobab Fizz",
    category: "Identity & Packaging",
    note: "Three illustrated cans for a baobab soda, launched with a splash of citrus and colour.",
    added: "2026-12-23",
    featured: true,
  },
  {
    slug: "medusa-fragrance",
    title: "Medusa",
    brand: "Medusa Fragrance",
    category: "Identity & Packaging",
    note: "A scent of the deep: a jellyfish suspended inside the bottle, washed by a cold tide.",
    added: "2026-12-23",
    featured: true,
  },

  /* ---------------- Campaigns ---------------- */
  {
    slug: "outrun",
    title: "Outrun",
    brand: "Stride",
    category: "Campaigns",
    note: "Speed made visible with light trails and a heavy condensed headline.",
    added: "2026-12-23",
    featured: true,
  },
  {
    slug: "victoria-falls",
    title: "Victoria Falls",
    brand: "Travel poster",
    category: "Campaigns",
    note: "A retro travel poster for Mosi-oa-Tunya, the smoke that thunders.",
    added: "2026-12-23",
    featured: true,
  },

  /* ---------------- Editorial ---------------- */
  {
    slug: "the-rain-remembers",
    title: "The Rain Remembers",
    brand: "Book cover",
    category: "Editorial",
    note: "A painted novel cover: one red umbrella under a heavy, flowering sky.",
    added: "2026-12-23",
  },

  /* ---------------- Posters & Social ---------------- */
  {
    slug: "cheers-to-us",
    title: "Cheers to us",
    brand: "Celebration series",
    category: "Posters & Social",
    note: "For the wins, big and small: two coupes caught mid-toast with a crown of splashing champagne.",
    added: "2026-12-23",
    featured: true,
  },
  {
    slug: "cheat-day",
    title: "Cheat Day",
    brand: "Food campaign",
    category: "Posters & Social",
    note: "An exploded burger and flying fries on a bold red ground. No regrets on the menu.",
    added: "2026-12-23",
  },
  {
    slug: "burger-vs-pizza",
    title: "Burger vs Pizza",
    brand: "Food campaign",
    category: "Posters & Social",
    note: "A title fight with the fries as referee.",
    added: "2026-12-23",
  },
  {
    slug: "happy-food",
    title: "Happy food, happy mood",
    brand: "Food campaign",
    category: "Posters & Social",
    note: "Pizza, a burger and fries arranged into a grin on cobalt blue.",
    added: "2026-12-23",
  },
  {
    slug: "headphones-on",
    title: "Headphones on, world off",
    brand: "Poster series",
    category: "Posters & Social",
    note: "Sound rippling out under a violet sunset sky.",
    added: "2026-12-23",
  },
  {
    slug: "go-with-the-flow",
    title: "Go with the flow",
    brand: "Poster series",
    category: "Posters & Social",
    note: "Jellyfish drifting over stitched waves, framed by chunky hand-drawn type.",
    added: "2026-12-23",
  },

  /* ---------------- Music & Film ---------------- */
  {
    slug: "last-lantern",
    title: "Last Lantern",
    brand: "Film poster",
    category: "Music & Film",
    note: "Some lights find their way home: a film poster lit by a thousand lanterns.",
    added: "2026-12-23",
    featured: true,
  },
  {
    slug: "blue-hour-jazz",
    title: "Blue Hour Jazz",
    brand: "Event poster",
    category: "Music & Film",
    note: "A mid-century gig poster where the saxophone's sound becomes the layout.",
    added: "2026-12-23",
    featured: true,
  },
  {
    slug: "sing-it-loud",
    title: "Sing it loud",
    brand: "Live session poster",
    category: "Music & Film",
    note: "A single microphone in a column of red light and smoke.",
    added: "2026-12-23",
  },
  {
    slug: "strings-that-bloom",
    title: "Strings that bloom",
    brand: "Album cover",
    category: "Music & Film",
    note: "An acoustic guitar overgrown with wildflowers on green velvet.",
    added: "2026-12-23",
  },
];

/** All pieces, newest first. Pieces added on the same day keep their order above. */
export const portfolio: PortfolioPiece[] = raw
  .map((p, i) => ({ p, i }))
  .sort((a, b) => (a.p.added === b.p.added ? a.i - b.i : a.p.added < b.p.added ? 1 : -1))
  .map(({ p }) => p);

export const featuredPieces = portfolio.filter((p) => p.featured);

export const pieceImage = (p: PortfolioPiece) => `/portfolio/${p.slug}.jpg`;
export const pieceSize = (p: PortfolioPiece) => ({
  width: p.width ?? 1200,
  height: p.height ?? 1600,
});

export const getPiece = (slug: string) => portfolio.find((p) => p.slug === slug);

export const piecesIn = (category: PortfolioCategory) =>
  portfolio.filter((p) => p.category === category);

/** Pick pieces by slug in the order given (skips any that were removed). */
export const pick = (...slugs: string[]) =>
  slugs.map(getPiece).filter((p): p is PortfolioPiece => Boolean(p));
