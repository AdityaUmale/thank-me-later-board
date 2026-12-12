# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The general X crowd: people who saw the "<audience> thank me later <link>" trend in their timeline and want the scoreboard. They come to see who won, read the best one-liners, and find their friends or themselves. Most arrive from a link on X, many on a phone.

## Product Purpose

Thank Me Later Board is the final leaderboard of the viral X format "<audience> thank me later" plus a link. It ranks the people behind these posts by impressions (X's view count), as counted on Dec 11, 2026. Success means the page itself spreads on X: people screenshot it, share it, and tag each other.

## Positioning

It's the only scoreboard for this one trend. It's built from real X data and limited to posts that actually match the format (an original post, a short one-liner, a link). It isn't a general analytics tool.

## Operating Context

- Visitors land from X, often on mobile, and often send the page on or screenshot it.
- The board is frozen. The data is a snapshot taken on Dec 11, 2026, and nothing refreshes it. The paid fetcher (treg CLI, GetXAPI search and batch lookup) was removed on Dec 12, 2026, once the trend had peaked.
- It's hosted free on GitHub Pages at https://adityaumale.github.io/thank-me-later-board/.

## Capabilities and Constraints

- Ranks each person by the views on their best post, or by total views across all their posts.
- Search covers names, handles, audiences, and link domains.
- Each post has: the one-liner, the audience phrase, the linked domain, views, likes, reposts, replies, bookmarks, the post time, and the author's name, handle, avatar, follower count and verified flag.
- Qualifying rule: an original post (no replies or reposts) that says "thank me later" or "thanks me later", has a link, has at most 14 words besides the link and phrase, was posted on or after Nov 20, 2026, and has at least 1,000 views.
- The page is a single static HTML file that reads `data.json` once. There's no framework or build step.
- Real posts include NSFW one-liners. Hiding one means deleting it from `data.json`.

## Brand Commitments

- Name: "Thank Me Later Board". No personal or company branding.
- Visual direction (chosen Dec 11, 2026): the category standard, a clean, conventional leaderboard, played straight. The quality bar is Linear/Vercel product UI and Product Hunt's leaderboard. No novelty themes.

## Evidence on Hand

- The snapshot in `public/data.json`: 642 posts from 426 creators and about 152M total impressions as of Dec 11, 2026.
- Avatars, names and posts are real X content. Never invent posts, counts, or creators.

## Product Principles

- The content is the show: the real one-liners and the people behind them come first.
- Built to be shared: every rank and post should be easy to read in a screenshot and easy to link to.
- Honest numbers: show real impressions, say when they were counted, and never imply growth data the board doesn't have.
- Fast on a phone, straight from an X link.
