---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: []
---

# Leaderboard page (public/index.html)

Scope: the one public page. Visitor mode: Experience. The ranked list of real posts is the work, and it leads from the first viewport.

Audience and job: the general X crowd arriving from a link, often on a phone. They want to see who won, read the best one-liners, find themselves or friends, and share a rank.

Constraints: one static HTML file that reads data.json once; the data is a finished snapshot from Dec 11, 2026 (the paid fetcher was removed on 2026-12-12); real data only; NSFW one-liners exist; hosted on GitHub Pages.

Memorable moment: the #1 row, tinted and featured, read in one glance. (The live re-rank slide went away with the refresh.)

## Direction contract

THESIS: A leaderboard built like a well-made product page, not a novelty. The ranked list of real posts is the page. It refuses the gamer podium, neon glow, and the cream editorial look.

OWN-WORLD: Neutral white and near-black tinted slate; one blue accent for links, verification and the active tab; no other hue. Mona Sans throughout with tabular numerals. 1px hairline borders, 8–12px radii, no decorative shadows, round avatars, and a bordered views box on every row in the manner of a vote box. Icons are authored SVG in one 1.5px stroke.

STORY: A visitor understands who is winning in one glance, believes the numbers are real and dated, searches for a name, opens the post, and shares the page link on X.

FIRST VIEWPORT: A sticky 56px nav: wordmark on the left; theme on the right. The title "Top “thank me later” posts on X" with a subtitle that gives the snapshot date, then the counts. Tabs (Top post, All posts) and search in one row. Rows start right away: ranks 1–3 are larger featured rows, and #1 is tinted. On desktop, a right sidebar holds the trend explainer and how ranking works, with the snapshot dates. The primary action is reading the list. There are no share buttons (removed at the user's request on 2026-12-11).

FORM: The category standard (canon), chosen by the user, at the craft of Linear/Vercel and Product Hunt's leaderboard. Seed key 04fc6251. Signature interaction: none since the board froze; the views box on every row carries the identity.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
