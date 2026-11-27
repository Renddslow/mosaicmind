# Mosaic Mind Counseling

Static site for [mosaicmind.co](https://mosaicmind.co), rebuilt from the original
GoHighLevel funnel. Next.js (App Router, static export) with TinaCMS for editing.

## Commands

```bash
npm run dev          # site on :3000, editor on :3000/admin/index.html
npm run build:local  # static export to out/, content read from disk
npm run build        # static export, content read from Tina Cloud
npm start            # serve the built out/ directory
```

`npm run dev` needs no accounts or environment variables — Tina reads and writes
the JSON files in `content/` directly, and saving in the editor edits those files.

> The build scripts set `NODE_ENV=production` explicitly. The Tina CLI runs its
> `-c` subcommand with `NODE_ENV=development`, which makes `next build` prerender
> against React's development build and crash on the error page.

## Layout

```
app/                 one folder per route; each pairs a server page.tsx that
                     fetches content with a client component for live editing
components/          Section/Row/Col primitives, Button, Card, Faq, page bands
content/pages/       home.json  about.json  service.json  contact.json
content/settings/    site.json  - logo, nav, footer, contact, therapist bio
lib/content.ts       the shapes the components render against
public/main.css      the entire design; no CSS-in-JS, no framework
public/service/      static redirect to /services, for old inbound links
tina/config.ts       the editing schema
```

## Content model

The layout is fixed and the schema mirrors it: the editor changes words and
images, and cannot rearrange or remove sections. Five collections, each a
single document:

- **Site Settings** (`content/settings/site.json`) - logo, header nav, footer
  links, phone, email, copyright, and the therapist bio. The bio lives here
  rather than on a page because Home and About both show it; write it once.
- **Home**, **About**, **Services**, **Contact** (`content/pages/*.json`) - the
  bands belonging to each page.

Adding a page means adding a JSON file, a collection in `tina/config.ts`, and a
route under `app/`. `allowedActions` blocks creating pages from inside the
editor, since a new JSON file without a matching route would render nowhere.

A note on rich text: in a JSON collection Tina stores a `rich-text` field as a
**markdown string**, not as an AST. The About banner body is the only such
field. Hand-writing an AST there yields an `invalid_markdown` node that crashes
the render, and Tina caches the parse in `tina/__generated__` - delete it after
changing the shape of a rich-text value.

## Production editing

Deploying the editor needs a free Tina Cloud project:

1. Create one at <https://app.tina.io> and connect this repository.
2. Copy `.env.example` to `.env` and fill in `NEXT_PUBLIC_TINA_CLIENT_ID` and
   `TINA_TOKEN`.
3. Deploy with `npm run build`.

Edits then land as commits on the configured branch. Without Tina Cloud the site
still builds and deploys fine via `npm run build:local` — only the hosted editor
is unavailable.

## Differences from the original site

The rebuild is pixel-identical to the old site at 1440px, 1024px and 390px, with
these deliberate exceptions:

- **Mobile buttons are 40px shorter.** The original wrapped every button label
  in two empty icon slots. On mobile the label filled the line, pushing both
  empty slots onto lines of their own and adding 40px of blank space inside each
  button. Restoring that look means a fixed height on `.btn` under 768px.
- **Headings no longer need JavaScript.** The therapist and approach headings
  carried an inline `opacity: 0` that the original's scroll script cleared. They
  render immediately here; the fade-in is gone.
- **The email address is real.** The original obfuscated it through Cloudflare,
  so it showed as `[email protected]` without JavaScript.
- **Footer "HOME" points at `/`,** not `/home` as the original did.
- **Services lives at `/services`,** not the original's singular `/service`.
  `public/service/index.html` redirects the old URL so inbound links survive.
- **The FAQ and the mobile menu are React state,** not the builder's scripts.
- **The Services cards share one photo** between "Dissociation" and "Life
  Transitions" - that is how the original is, not a porting mistake.
- **The mobile menu icon is an inline SVG,** not a Font Awesome webfont glyph.
- **Images are higher resolution** (1600px wide rather than 1200px), so photo
  pixels differ slightly from the original even where the layout matches.

## How the rebuild was checked

The **home page** was held to pixel parity. The old site and this build were
rendered side by side in headless Chrome and compared three ways: section geometry, a list of every text run with its box and
font, and a masked pixel diff. With the photo areas masked out (same pictures,
different CDN renditions, so their pixels differ by resampling alone):

| Width  | Page height            | Non-image pixels differing     |
| ------ | ---------------------- | ------------------------------ |
| 1440px | 2464px, both           | 0.020% - the email, nothing else |
| 1024px | 2361px, both           | 0.030% - the email, nothing else |
| 390px  | 80px shorter by design | 0.758% above the first button  |

Every section's y position and height matches to three decimal places at 1440px
and 1024px. The mobile residue is the menu icon plus antialiasing from a 0.13px
offset: below 480px the original served a differently cropped logo, 53.13px tall
instead of 53.00px, and everything below it inherited the fraction.

**About, Services and Contact were matched by measurement, not by pixel diff.**
Their spacing, type sizes, colours and card treatments were read off the live
pages and reproduced, then checked side by side at 1440px and 390px - but they
were not chased to the sub-pixel the way the home page was. Those three pages
are also where the original is least consistent with itself: three different
card dressings, two button radii, a 59px heading on Contact against 48px
elsewhere. Some of that was normalised onto the shared primitives rather than
reproduced declaration by declaration.

## Why the stylesheet looks the way it does

`public/main.css` carries the values the original *computed*, not the ones it
declared. The old builder nested four wrapper divs around every text block, so
`em` line-heights and paddings resolved against font sizes that no longer exist
here. Two headings keep a deliberate split between a block font size and an
inline one — collapsing them tightens the line spacing. Those spots are
commented in the file.
