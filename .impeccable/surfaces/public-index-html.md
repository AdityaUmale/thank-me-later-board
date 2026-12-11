---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: []
---

# Leaderboard page (public/index.html)

Scope: the one public page. Visitor mode: Experience. The ranked list of real posts is the work, and it leads from the first viewport.

Audience and job: the general X crowd arriving from a link, often on a phone. They want to see who's winning, read the best one-liners, find themselves or friends, and share a rank.

Constraints: one static HTML file that reads data.json and refreshes every minute; real data only; NSFW one-liners exist; it runs on localhost until hosting is decided.

Memorable moment: when the board updates, rows that changed rank slide to their new places.

## Direction contract

THESIS: A leaderboard built like a well-made product page, not a novelty. The ranked list of real posts is the page. It refuses the gamer podium, neon glow, and the cream editorial look.

OWN-WORLD: Neutral white and near-black tinted slate; one blue accent for links, verification and the active tab; green and red only for movement. Geist throughout with tabular numerals. 1px hairline borders, 8–12px radii, no decorative shadows, round avatars, and a bordered views box on every row in the manner of a vote box. Icons are authored SVG in one 1.5px stroke.

STORY: A visitor understands who is winning in one glance, believes the numbers are real and fresh, searches for a name, opens the post, and shares the page link on X.

FIRST VIEWPORT: A sticky 56px nav: wordmark on the left; live status and theme on the right. The title "Top “thank me later” posts on X" with a one-line subtitle of counts and freshness. Tabs (Top post, All posts, Rising), a time filter and search in one row. Rows start right away: ranks 1–3 are larger featured rows, and #1 is tinted. On desktop, a right sidebar holds the trend explainer, the numbers, Rising now, and how ranking works. The primary action is reading the list. There are no share buttons (removed at the user's request on 2026-12-11).

FORM: The category standard (canon), chosen by the user, at the craft of Linear/Vercel and Product Hunt's leaderboard. Seed key 04fc6251. Signature interaction: a live refresh reorders changed rows with a FLIP slide and tints their changed counts once.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
