# Atyantra Logo Kit & Brand Guide

**The logo is the wordmark: "ATYANTRA"** — bold, uppercase, wide letter-
spacing, set in Inter 700. No separate icon/symbol. Matches owner-approved
reference.

## Contents

```
brand/logo/
  wordmark-light.html      source — renders wordmark on white bg (Inter 700)
  wordmark-dark.html       source — renders wordmark on #191919 bg
  export.js                regenerates everything below from the two masters
  master-on-light.png      raw browser-rendered master (ink on white)
  master-on-dark.png       raw browser-rendered master (white on ink)
  png/
    wordmark-ink-transparent-{200..2400}.png     dark text, transparent bg
    wordmark-white-transparent-{200..2400}.png   white text, transparent bg
    wordmark-ink-on-light-{200..2400}.png        dark text, flattened on #FFFFFF
    wordmark-white-on-dark-{200..2400}.png       white text, flattened on #191919
  favicon/
    favicon-{16,32,48,180,192,512}.png   square "A" monogram (interim — see below)
```

Widths generated: 200, 400, 800, 1200, 1600, 2400 px (wordmark is wide/short,
so sized by width not a square canvas).

## Wordmark spec

- Typeface: **Inter**, weight **700**.
- Case: **uppercase**.
- Letter-spacing: **0.3em** (wide tracking, matches reference image).
- Color: `#191919` (ink) on light backgrounds, `#FFFFFF` on dark/`#191919`.
- No other type treatment (no italics, no mixed weights, no icon alongside it).

`components/Logo.tsx` implements this live in the Next.js site as text (not
an image) so it stays crisp and theme-colorable — `font-bold uppercase
tracking-[0.3em]`, inherits `currentColor` via Tailwind `text-*` classes.
This exported PNG/SVG kit is for use *outside* the website (decks, social,
email, docs).

## Color variants

| Variant | Color | Use on |
|---|---|---|
| `wordmark-ink` | `#191919` | light backgrounds |
| `wordmark-white` | `#FFFFFF` | dark backgrounds, photos, video overlays |

No secondary/accent brand color defined yet — site is ink/bg monochrome.

## Clearspace & minimum size

- Clearspace ≥ the cap-height of the "A" on all sides before other elements
  or the frame edge. The transparent/flattened exports already carry ~35%
  padding baked in for this.
- Minimum width: **~120px** for the full wordmark to stay legible at the
  0.3em tracking. Below that, tracked-out caps start to look sparse/broken.
- The wordmark does **not** work as a favicon/app-icon (too wide, no square
  form). Favicons use an interim **"A" monogram** instead — flagged below.

## Favicon / app icon (interim)

No dedicated monogram or icon mark has been approved. `favicon/` currently
contains a plain "A" in the same weight/color as a placeholder square icon.
**Treat this as provisional** — same status as the old geometric mark it
replaces. Swap it out once the owner approves a real icon treatment (could
be a cropped "A" from the wordmark itself, or a distinct symbol).

## Misuse

- Don't substitute another typeface or weight.
- Don't tighten/loosen the tracking.
- Don't mix case (no "Atyantra" title-case lockup — uppercase only).
- Don't add a tagline, icon, or other element directly attached to the
  wordmark without a defined lockup spec (none exists yet).
- Don't stretch/distort aspect ratio — scale uniformly only.

## Regenerating

Masters are screenshots of the two HTML sources (rendered via a real
browser so Inter renders correctly), then processed with `export.js` into
sized PNGs (transparent versions use a luminance→alpha mask, so edges
stay anti-aliased).

```bash
# 1. serve this folder locally, e.g.:
node -e "require('http').createServer((req,res)=>{const fs=require('fs');const path=require('path');let f=path.join(__dirname,req.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();return}res.writeHead(200,{'Content-Type':'text/html'});res.end(d)})}).listen(8991)"

# 2. open wordmark-light.html and wordmark-dark.html in a browser at 1600x400,
#    screenshot each to master-on-light.png / master-on-dark.png

# 3. regenerate all sizes/variants
node export.js
```
