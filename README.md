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
app/                 route + the client wrapper that feeds Tina's live editing
components/          Section/Row/Col primitives, Button, and one per band
content/pages/       home.json      - the home page's copy and images
content/settings/    site.json      - logo, nav, footer links, contact details
lib/content.ts       the shapes the components render against
public/main.css      the entire design; no CSS-in-JS, no framework
tina/config.ts       the editing schema
```

`content/about.md` is copy for an About page that doesn't exist yet. It is not
part of any collection, so Tina ignores it.

## Content model

The layout is fixed and the schema mirrors it: the editor changes words and
images, and cannot rearrange or remove sections. Two collections:

- **Site Settings** (`content/settings/site.json`) — logo, header nav, footer
  links, phone, email, copyright line. Shared by every page.
- **Pages** (`content/pages/home.json`) — three bands: `hero`, `therapist`,
  `approach`. Each has a heading, body, image and a button.

Adding a page means adding a JSON file under `content/pages/` and a route under
`app/`. The schema already supports it; `allowedActions` is what blocks creating
pages from inside the editor, since a new JSON file without a matching route
would render nowhere.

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
- **The mobile menu icon is an inline SVG,** not a Font Awesome webfont glyph.
- **Images are higher resolution** (1600px wide rather than 1200px), so photo
  pixels differ slightly from the original even where the layout matches.

## How the rebuild was checked

The old site and this build were rendered side by side in headless Chrome and
compared three ways: section geometry, a list of every text run with its box and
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

## Why the stylesheet looks the way it does

`public/main.css` carries the values the original *computed*, not the ones it
declared. The old builder nested four wrapper divs around every text block, so
`em` line-heights and paddings resolved against font sizes that no longer exist
here. Two headings keep a deliberate split between a block font size and an
inline one — collapsing them tightens the line spacing. Those spots are
commented in the file.
