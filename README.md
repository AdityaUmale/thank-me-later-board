# Thank Me Later leaderboard

The final leaderboard of the viral X format:

> college students thank me later
> https://jellykit.site

Each post is an audience, the words "thank me later", and a link. The page ranks the people behind
these posts by impressions (X's view count).

Live at **https://adityaumale.github.io/thank-me-later-board/**.

The board is finished. Its numbers are a snapshot of X taken on Dec 11, 2026, and it doesn't fetch
anything, so it costs nothing to keep online. The paid fetcher (`fetch.mjs`, which read X through
GetXAPI on the treg CLI) was removed on Dec 12, 2026. It's in the git history at commit `1d866c9`
if you ever need it again.

## How it works

| Piece | What it does |
| --- | --- |
| `public/index.html` | The page. It reads `data.json` once when it opens. |
| `public/data.json` | The snapshot: 642 posts from 426 creators, about 152M views in total. |
| `public/og-image.png` | The preview image X shows when someone shares the board. It's made from `scripts/og-card.html`. |
| `server.mjs` | Serves the page on this Mac, for a local preview. |
| `publish.mjs` | Pushes `public/` to the `gh-pages` branch, which GitHub Pages serves. |
| `PRODUCT.md`, `DESIGN.md`, `.impeccable/` | Product facts, the design system, and the design brief and review files from the Impeccable redesign. |

### What counts as a post in the format

- An original post: replies and reposts don't count.
- It says "thank me later" (or "thanks me later").
- It contains a link.
- It's a one-liner: at most 14 words once the link and the phrase are removed.
- It was posted between Nov 20 and Dec 11, 2026.
- It has at least 1,000 views.

### Ranking

- **Top post** (default): each person is ranked by the views on their best post.
- **All posts**: views added up across every post they made in the format.

## Changing the live site

```sh
npm start          # preview at http://localhost:4747 (Ctrl+C to stop)
npm run publish    # put public/ online
```

`npm run publish` copies `public/` into one fresh commit and force-pushes it to the `gh-pages`
branch of [AdityaUmale/thank-me-later-board](https://github.com/AdityaUmale/thank-me-later-board).
GitHub Pages takes a minute or two to show it. The push signs in with the GitHub CLI's login
(`gh auth login`).

To hide a post, delete it from `public/data.json` and publish. The totals at the top of the page
come from `stats` in the same file, so lower those too.

The `og:image`, `twitter:image`, `og:url` and canonical tags in `public/index.html` use the full
address of the live site. If the site moves, change them too: X only shows the preview image for a
full URL.
