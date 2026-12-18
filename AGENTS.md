# Atyantra website — agent entry

Website for Atyantra, a holding company. First product: **jNI** (network troubleshooting AI,
pre-launch, diagnose-only). Also network consulting. Fresh repo, not part of the platform repo.

**Rework of 2026-12:** read [docs/rework-2026-12.md](docs/rework-2026-12.md) first — decisions,
claims rules (enforced by `test/claims.test.ts`) and open founder items. The site is the Next.js
app at the repo root; it carries over the light blue-white and video-hero look of `landing/`.
`landing/` is retired and kept only for reference until the new site ships.

## Read before building
1. [DESIGN.md](DESIGN.md) — design system, typography, color, motion rules
2. [SKILLS.md](SKILLS.md) — installed skill roster, when to use each, recommended build flow
3. [README.md](README.md) — stack, setup, deploy

## Stack (default — confirm before deviating)
Next.js (latest, breaking changes vs training data — check `node_modules/next/dist/docs/` before writing framework code), TypeScript, Tailwind.

**Look:** the owner-approved light blue-white scheme, refreshed 2026-12-17 after cloudflare.com and
flighty.com: full width (owner: use the entire page width), city video inside a rounded home hero panel (`components/HeroVideo.tsx`),
bento tiles, grouped nav, a wireframe switch on /jni (see DESIGN.md → Deviations 7–11; the animated
contour background was removed at the owner’s request 2026-12-15,
tokens in `lib/ui.ts` + `app/globals.css`). Do not "correct" it toward a dark theme or network-graph
visuals. See [DESIGN.md](DESIGN.md) → "Deviations" and "Verification".

## Process
Use `brainstorming` skill before first-pass structure/IA decisions. Use `frontend-design` / installed taste skills (`high-end-visual-design`, `design-taste-frontend`, `emil-design-eng`, `apple-design`) for visual direction — avoid generic AI-site look (no default shadcn hero, no purple gradient blobs, no generic 3-card feature grid unless justified). The carried-over look above stays.

## Owner
director@atyantra.io — Atyantra founder/director.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
