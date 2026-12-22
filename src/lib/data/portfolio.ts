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
    added: "2026-12-22",
    featured: true,
  },
  {
    slug: "kopje-coffee",
    title: "Kopje Coffee Roasters",
    brand: "Kopje Coffee Roasters",
    category: "Identity & Packaging",
    note: "A balancing-rock mark and burnt-clay palette carried across bags, cups, cards and a wax stamp.",
    added: "2026-12-22",
    featured: true,
  },
  {
    slug: "marula-gold",
    title: "Marula Gold",
    brand: "Marula Gold",
    category: "Identity & Packaging",
    note: "Marula oil shot in hard morning light, so the product reads as liquid sunlight.",
    added: "2026-12-22",
    featured: true,
  },
  {
    slug: "msasa-skincare",
    title: "Msasa",
    brand: "Msasa Skincare",
    category: "Identity & Packaging",
    note: "Amber glass, copper caps and msasa leaves on raw stone: a skincare line that feels of this place.",
    added: "2026-12-22",
  },
  {
    slug: "baobab-fizz",
    title: "Baobab Fizz",
    brand: "Baobab Fizz",
    category: "Identity & Packaging",
    note: "Three illustrated cans for a baobab soda, launched with a splash of citrus and colour.",
    added: "2026-12-22",
  },
  {
    slug: "medusa-fragrance",
    title: "Medusa",
    brand: "Medusa Fragrance",
    category: "Identity & Packaging",
    note: "A scent of the deep: a jellyfish suspended inside the bottle, washed by a cold tide.",
    added: "2026-12-22",
  },

  /* ---------------- Campaigns ---------------- */
  {
    slug: "fly-into-bloom",
    title: "Fly into bloom",
    brand: "Jacaranda Air",
    category: "Campaigns",
    note: "A street poster for an airline, timed for jacaranda season and set under the trees it talks about.",
    added: "2026-12-22",
    featured: true,
  },
  {
    slug: "outrun",
    title: "Outrun",
    brand: "Stride",
    category: "Campaigns",
    note: "Speed made visible with light trails and a heavy condensed headline.",
    added: "2026-12-22",
  },
  {
    slug: "victoria-falls",
    title: "Victoria Falls",
    brand: "Travel poster",
    category: "Campaigns",
    note: "A retro travel poster for Mosi-oa-Tunya, the smoke that thunders.",
    added: "2026-12-22",
  },
  {
    slug: "great-zimbabwe",
    title: "Great Zimbabwe",
    brand: "Travel poster",
    category: "Campaigns",
    note: "The conical tower under a gold sun, in a flat, print-ready style.",
    added: "2026-12-22",
  },

  /* ---------------- Editorial ---------------- */
  {
    slug: "indigo",
    title: "Indigo",
    brand: "Indigo, collection one",
    category: "Editorial",
    note: "A fashion lookbook cover where the fabric does the talking.",
    added: "2026-12-22",
    featured: true,
  },
  {
    slug: "the-purple-season",
    title: "The purple season",
    brand: "City magazine feature",
    category: "Editorial",
    note: "A feature opener for the few weeks a year when the whole city turns violet.",
    added: "2026-12-22",
  },
  {
    slug: "tide-magazine",
    title: "TIDE",
    brand: "TIDE, the quiet issue",
    category: "Editorial",
    note: "A magazine cover built on one aerial photograph and a lot of restraint.",
    added: "2026-12-22",
  },
  {
    slug: "allegro",
    title: "Allegro",
    brand: "Ballet season",
    category: "Editorial",
    note: "The art of rising: a dance cover with room to breathe.",
    added: "2026-12-22",
  },
  {
    slug: "the-rain-remembers",
    title: "The Rain Remembers",
    brand: "Book cover",
    category: "Editorial",
    note: "A painted novel cover: one red umbrella under a heavy, flowering sky.",
    added: "2026-12-22",
  },

  /* ---------------- Digital ---------------- */
  {
    slug: "stone-and-sky",
    title: "Stone and Sky",
    brand: "Stone and Sky Lodge",
    category: "Digital",
    note: "A booking-led home page for a lodge among granite kopjes: sleep among the stones.",
    added: "2026-12-22",
    featured: true,
  },
  {
    slug: "crumb-bakery",
    title: "CRUMB",
    brand: "CRUMB Bakery",
    category: "Digital",
    note: "A social grid for a neighbourhood bakery, fresh at seven every morning.",
    added: "2026-12-22",
  },
  {
    slug: "sprout-app",
    title: "Sprout",
    brand: "Sprout",
    category: "Digital",
    note: "A calm plant-care app that remembers every watering day for you.",
    added: "2026-12-22",
  },

  /* ---------------- Posters & Social ---------------- */
  {
    slug: "drift-slowly",
    title: "Drift slowly",
    brand: "Poster series",
    category: "Posters & Social",
    note: "Let the tide carry you: a jellyfish lit from above in deep teal.",
    added: "2026-12-22",
  },
  {
    slug: "soft-things-survive-storms",
    title: "Soft things survive storms",
    brand: "Poster series",
    category: "Posters & Social",
    note: "Two-colour waves and jellyfish in a bold, hand-lettered print.",
    added: "2026-12-22",
  },
  {
    slug: "melt-season",
    title: "Melt season",
    brand: "Ice cream campaign",
    category: "Posters & Social",
    note: "Summer in December, one dripping cone at a time.",
    added: "2026-12-22",
  },
  {
    slug: "pick-your-mood",
    title: "Pick your mood",
    brand: "Ice cream campaign",
    category: "Posters & Social",
    note: "Twenty scoops arranged as a colour chart, with one that got away.",
    added: "2026-12-22",
  },
  {
    slug: "sweet-escape",
    title: "Sweet escape",
    brand: "Ice cream campaign",
    category: "Posters & Social",
    note: "A scoop the size of a planet, with a ladder up from the clouds.",
    added: "2026-12-22",
  },
  {
    slug: "well-earned",
    title: "Well earned",
    brand: "Celebration series",
    category: "Posters & Social",
    note: "A quiet toast: one glass and the shadow it throws.",
    added: "2026-12-22",
  },
  {
    slug: "pop-the-next-chapter",
    title: "Pop the next chapter",
    brand: "New year campaign",
    category: "Posters & Social",
    note: "2027 cut out of satin and confetti for a new-year post.",
    added: "2026-12-22",
  },
  {
    slug: "burger-vs-pizza",
    title: "Burger vs Pizza",
    brand: "Food campaign",
    category: "Posters & Social",
    note: "A title fight with the fries as referee.",
    added: "2026-12-22",
  },
  {
    slug: "field-guide-to-hunger",
    title: "Field Guide to Hunger",
    brand: "Food campaign",
    category: "Posters & Social",
    note: "Fast food drawn like a natural-history plate, with figure labels.",
    added: "2026-12-22",
  },
  {
    slug: "dance-anyway",
    title: "Dance anyway",
    brand: "Ballet season",
    category: "Posters & Social",
    note: "A dancer built from cut paper ribbons on cobalt.",
    added: "2026-12-22",
  },

  /* ---------------- Music & Film ---------------- */
  {
    slug: "last-lantern",
    title: "Last Lantern",
    brand: "Film poster",
    category: "Music & Film",
    note: "Some lights find their way home: a film poster lit by a thousand lanterns.",
    added: "2026-12-22",
    featured: true,
  },
  {
    slug: "night-garden",
    title: "Night Garden",
    brand: "Album cover",
    category: "Music & Film",
    note: "A vinyl sleeve of moonlit flowers that seem to glow on their own.",
    added: "2026-12-22",
  },
  {
    slug: "blue-hour-jazz",
    title: "Blue Hour Jazz",
    brand: "Event poster",
    category: "Music & Film",
    note: "A mid-century gig poster where the saxophone's sound becomes the layout.",
    added: "2026-12-22",
    featured: true,
  },
  {
    slug: "strings-that-bloom",
    title: "Strings that bloom",
    brand: "Album cover",
    category: "Music & Film",
    note: "An acoustic guitar overgrown with wildflowers on green velvet.",
    added: "2026-12-22",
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
