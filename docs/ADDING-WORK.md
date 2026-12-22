# Adding new work to the portfolio

Every gallery on the site (home page wall, selected work, /work, service pages,
each piece's own page) reads from one list: `src/lib/data/portfolio.ts`.
Adding a piece takes two steps and needs no other code changes.

## 1. Add the image

- Export the design as **JPG** (Canva: Share > Download > JPG). Portrait 3:4
  works best; **1200 x 1600 px** is ideal.
- Name it with the piece's slug: lowercase, words joined by `-`,
  e.g. `harvest-moon-festival.jpg`.
- Put it in `public/portfolio/`.

## 2. Add the entry

Open `src/lib/data/portfolio.ts` and add a block at the **top** of the `raw`
list (any position works; pieces are sorted newest first by `added`):

```ts
{
  slug: "harvest-moon-festival",          // must match the file name
  title: "Harvest Moon",
  brand: "Harvest Moon Festival",         // the brand or subject
  category: "Music & Film",               // one of the categories at the top of the file
  note: "One or two sentences about the idea behind the piece.",
  added: "2027-01-05",                    // today's date, YYYY-MM-DD
  // featured: true,                      // also show on the home page
  // client: true,                        // only for real, paying client work
  // width: 1080, height: 1350,           // only if the image is not 3:4
},
```

Categories: `Identity & Packaging`, `Campaigns`, `Editorial`, `Digital`,
`Posters & Social`, `Music & Film`.

## Rules for what goes up

- Finished, high-standard pieces only. No placeholder text, phone numbers,
  `yourwebsite.com` or lorem ipsum on the design.
- No personal name or email on the design (the site speaks as the studio).
- Keep about 8 pieces marked `featured`; un-feature an older one when you
  feature a new one.
- Pieces are labelled "Studio concept" unless `client: true` is set.

Pushing to `main` deploys to yonahstudios.com. Push to a branch first to get a
Vercel preview link.
