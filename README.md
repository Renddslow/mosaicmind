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
