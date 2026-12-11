# Thank Me Later leaderboard

A one-page live leaderboard of the viral X format:

> college students thank me later
> https://jellykit.site

Each post is an audience, the words "thank me later", and a link. The page ranks the people behind
these posts by impressions (X's view count) and keeps itself up to date.

Live at **https://adityaumale.github.io/thank-me-later-board/**, and on this Mac at
http://localhost:4747.

## How it works

| Piece | What it does |
| --- | --- |
| `fetch.mjs` | Searches X for new posts in the format and refreshes view counts of the ones already tracked. Writes `public/data.json`. |
| `server.mjs` | Serves the page and runs `fetch.mjs` every 3 hours, then `publish.mjs`. |
| `publish.mjs` | Pushes `public/` to the `gh-pages` branch, which GitHub Pages serves. |
| `public/index.html` | The page. Checks for new data shortly after each refresh is due, so an open tab stays current. |
| `data/store.json` | Every post found so far, with a history of its view counts. Used for the "Rising 24h" ranking. |
| `exclude.json` | Posts or accounts to hide from the board. |
| `public/og-image.png` | The preview image X shows when someone shares the board. It's made from `scripts/og-card.html`. |
| `PRODUCT.md`, `DESIGN.md`, `.impeccable/` | Product facts, the design system, and the design brief and review files from the Impeccable redesign. |

X data comes through the [treg](https://treg.to) CLI that's already installed on this Mac. It uses
the `getxapi.x.search.posts` and `getxapi.x.post.batch` endpoints and pays from your treg balance.

### What counts as a post in the format

- An original post: replies and reposts don't count.
- It says "thank me later" (or "thanks me later").
- It contains a link.
- It's a one-liner: at most 14 words once the link and the phrase are removed.
- It was posted on or after Nov 20, 2026.
- It has at least 1,000 views. Smaller posts are tracked, but kept off the board.

### Ranking

- **Top post** (default): each person is ranked by the views on their best post.
- **All posts**: views added up across every post they made in the format.
- **Rising 24h**: views gained in the last 24 hours. For the first day it shows growth since
  tracking started on Dec 11, 2026.

## Running it

The board runs in the background as a macOS LaunchAgent. It starts at login, and it restarts if it
crashes. You don't need to do anything to keep it running.

```sh
npm run autostart:off   # stop it and remove the LaunchAgent
npm run autostart:on    # turn it back on
npm start               # or run it in the foreground instead (Ctrl+C to stop)
npm run fetch           # run one update now
npm run publish         # push the current page and data to GitHub Pages now
npm run backfill        # deep update: walks every day since the trend started
```

Logs are in `logs/server.log`.

To change the port or the refresh interval, set the variables when you turn autostart on:

```sh
REFRESH_MINUTES=360 PORT=8080 npm run autostart:on
```

### Why the folder lives in ~/Developer

The real folder is `~/Developer/thank-me-later-leaderboard`, and the Desktop has a shortcut
(symlink) to it. macOS stops background services from reading files in `~/Desktop` until someone
clicks "Allow" on a permission prompt. Keeping the files outside the Desktop lets the board keep
updating while nobody is at the computer.

## Cost

Each update makes about 20 calls and costs about $0.008. A deeper sweep runs once a day (about
110 calls, about $0.04) to catch posts the quick updates missed. At one update every 3 hours that's
about **$0.10 a day**, or about $3 a month. Check your balance with `treg balance`.

| Refresh every | Cost per day | Cost per month |
| --- | --- | --- |
| 30 minutes | about $0.42 | about $12.50 |
| 3 hours (current) | about $0.10 | about $3 |
| 6 hours | about $0.07 | about $2 |
| 24 hours | about $0.05 | about $1.50 |

The daily deep sweep is a fixed cost, so going below one update every 3 hours saves little.

There's no free source for this data. X's own API has no free reading for new developers, and its
pay-per-use rate (about $0.005 per post read) would cost far more. GetXAPI is the cheapest X search
in the treg catalog.

## Hiding posts

The board shows whatever goes viral, including NSFW posts. To hide a post or a whole account, add it
to `exclude.json`. The change shows up after the next update, or right away if you run `npm run fetch`:

```json
{
  "handles": ["someaccount"],
  "ids": ["2127243601809928271"]
}
```

A post's id is the number at the end of its URL.

## Share image

`public/og-image.png` shows the top 3 as of the day it was made, and it doesn't update by itself. To
refresh it, follow the steps in the comment at the top of `scripts/og-card.html`.

## Live site (GitHub Pages)

The public page is https://adityaumale.github.io/thank-me-later-board/, served by GitHub Pages from
the `gh-pages` branch of [AdityaUmale/thank-me-later-board](https://github.com/AdityaUmale/thank-me-later-board).

- After every refresh, `server.mjs` runs `publish.mjs`. It copies `public/` into a fresh commit and
  force-pushes it to `gh-pages`, so that branch always holds exactly one commit. GitHub Pages then
  takes a minute or two to put the new version online.
- The push uses the GitHub CLI's login (`gh auth login`). If `gh` is logged out, publishing fails
  and `logs/server.log` says so; the local board keeps working.
- Updates come from this Mac. While it's asleep or off, the live site stays up but the numbers stop
  changing, and the status turns grey once an update is 30 minutes late. It catches up at the next
  refresh after the Mac wakes.
- `main` holds the code only. `public/data.json` isn't committed there because it changes every
  refresh.
- Edits to `public/index.html` go live at the next refresh, or right away with `npm run publish`.
- To stop publishing, turn autostart on with `PUBLISH=0 npm run autostart:on`, or remove the `origin`
  remote.

The `og:image`, `twitter:image`, `og:url` and canonical tags in `public/index.html` use the full
address above. If the site moves, change them too: X only shows the preview image for a full URL.
