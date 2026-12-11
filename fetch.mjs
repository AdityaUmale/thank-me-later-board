// Collects "<audience> thank me later <link>" posts from X and writes the
// leaderboard data the page reads (public/data.json).
//
// Data comes from the treg CLI (getxapi endpoints): advanced search for new
// posts, then a batch lookup so view counts of tracked posts stay current.
//
//   node fetch.mjs            incremental run (what the server runs on a timer)
//   node fetch.mjs --backfill deep run: pages further back through search

import { execFile } from "node:child_process";
import { readFile, writeFile, rename, mkdir, stat, unlink } from "node:fs/promises";
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const STORE_PATH = path.join(ROOT, "data", "store.json");
const EXCLUDE_PATH = path.join(ROOT, "exclude.json");
const PUBLIC_PATH = path.join(ROOT, "public", "data.json");

export const CONFIG = {
  // The trend took off at the end of November 2026; nothing before this counts.
  since: process.env.TREND_SINCE || "2026-11-20",
  // Posts under this many views are kept in the store but left off the page.
  minViews: Number(process.env.MIN_VIEWS || 1000),
  // "One-liner" rule: words left after removing links and the phrase itself.
  maxWords: Number(process.env.MAX_WORDS || 14),
  // Tracked posts whose views get refreshed each run (100 ids per call).
  refreshTop: Number(process.env.REFRESH_TOP || 400),
};

const PHRASE_RE = /\bthanks?\s+me\s+later\b/i;
const URL_RE = /https?:\/\/\S+/gi;
const BASE_QUERY = `("thank me later" OR "thanks me later") filter:links -filter:replies -filter:retweets`;

// ---------------------------------------------------------------- treg calls

let callCount = 0;
const TREG_BIN = process.env.TREG_BIN || "treg";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function tregOnce(endpoint, params) {
  const args = ["call", endpoint, "--json"];
  for (const [k, v] of Object.entries(params)) args.push("--query", `${k}=${v}`);
  callCount++;
  return new Promise((resolve, reject) => {
    execFile(TREG_BIN, args, { maxBuffer: 64 * 1024 * 1024, timeout: 90_000 }, (err, stdout, stderr) => {
      if (err) {
        const detail = (stderr || stdout || "").trim().replace(/\s+/g, " ").slice(0, 300);
        return reject(new Error(`${endpoint} failed (exit ${err.code ?? "?"}): ${detail || err.message.slice(0, 120)}`));
      }
      try {
        const parsed = JSON.parse(stdout);
        resolve(parsed.result ?? parsed.output ?? parsed);
      } catch {
        reject(new Error(`${endpoint} returned non-JSON: ${stdout.slice(0, 200)}`));
      }
    });
  });
}

// Upstream search fails now and then; a short wait and a retry usually clears it.
async function treg(endpoint, params, attempts = 3) {
  for (let i = 1; ; i++) {
    try {
      return await tregOnce(endpoint, params);
    } catch (e) {
      if (i >= attempts) throw e;
      await sleep(2000 * i);
    }
  }
}

async function search(q, product, maxPages, stopWhen) {
  const out = [];
  let cursor;
  for (let page = 0; page < maxPages; page++) {
    const params = { q, product };
    if (cursor) params.cursor = cursor;
    let res;
    try {
      res = await treg("getxapi.x.search.posts", params);
    } catch (e) {
      console.warn("  search error:", e.message);
      break;
    }
    const tweets = res.tweets || [];
    out.push(...tweets);
    if (!res.has_more || !res.next_cursor || tweets.length === 0) break;
    if (stopWhen && stopWhen(tweets)) break;
    cursor = res.next_cursor;
  }
  return out;
}

async function batchLookup(ids) {
  const out = [];
  for (let i = 0; i < ids.length; i += 100) {
    const chunk = ids.slice(i, i + 100);
    try {
      const res = await treg("getxapi.x.post.batch", { tweet_ids: chunk.join(",") });
      out.push(...(res.data?.tweets || res.tweets || []));
    } catch (e) {
      console.warn("  batch error:", e.message);
    }
  }
  return out;
}

// ------------------------------------------------------------- format check

function linksOf(t) {
  const urls = (t.entities?.urls || [])
    .map((u) => u.expanded_url || u.url)
    .filter(Boolean);
  return [...new Set(urls)];
}

const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&apos;": "'" };
function decodeEntities(text) {
  return text.replace(/&(amp|lt|gt|quot|#39|apos);/g, (m) => ENTITIES[m]);
}

function stripLinks(text) {
  return decodeEntities(text).replace(URL_RE, " ").replace(/\s+/g, " ").trim();
}

// Words left once links, the phrase and emoji/punctuation are gone.
function leftoverWords(text) {
  return stripLinks(text)
    .replace(PHRASE_RE, " ")
    .replace(/[^\p{L}\p{N}'’$#@&+\-\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}

// "college students thank me later" -> "college students"
function audienceOf(text) {
  const clean = stripLinks(text);
  const m = clean.match(PHRASE_RE);
  let before = m ? clean.slice(0, m.index) : "";
  before = before
    .replace(/[\p{Extended_Pictographic}‍️]/gu, "")
    .replace(/^(hey|yo|attention|dear|all|to all( the| my)?)\s+/i, "")
    .replace(/[\s,.:;!\-–—]+$/u, "")
    .replace(/(,?\s*(bookmark this|save this|and|so|&))+$/i, "")
    .replace(/[\s,.:;!\-–—]+$/u, "")
    .trim();
  if (!before || before.split(/\s+/).length > 12) return null;
  return before;
}

export function matchesFormat(t) {
  if (!t || !t.text || t.isReply || t.retweeted_tweet) return false;
  if (!PHRASE_RE.test(t.text)) return false;
  if (linksOf(t).length === 0) return false;
  if (/\bdo(n'?t| not)\s+thank me later/i.test(t.text)) return false;
  return leftoverWords(t.text).length <= CONFIG.maxWords;
}

function normalize(t, now) {
  const a = t.author || {};
  return {
    id: String(t.id),
    url: t.url || `https://x.com/${a.userName}/status/${t.id}`,
    text: t.text,
    oneLiner: stripLinks(t.text),
    audience: audienceOf(t.text),
    links: linksOf(t),
    createdAt: new Date(t.createdAt).toISOString(),
    views: t.viewCount || 0,
    likes: t.likeCount || 0,
    reposts: t.retweetCount || 0,
    replies: t.replyCount || 0,
    quotes: t.quoteCount || 0,
    bookmarks: t.bookmarkCount || 0,
    author: {
      id: String(a.id || ""),
      handle: a.userName || "",
      name: a.name || a.userName || "",
      avatar: a.profilePicture || "",
      followers: a.followers || 0,
      verified: !!(a.isBlueVerified || a.isVerified),
    },
    updatedAt: now,
  };
}

// ------------------------------------------------------------------- store

async function loadStore() {
  try {
    return JSON.parse(await readFile(STORE_PATH, "utf8"));
  } catch {
    return { posts: {}, runs: 0, lastRunAt: null };
  }
}

async function writeJSON(file, data) {
  await mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  await writeFile(tmp, JSON.stringify(data));
  await rename(tmp, file);
}

function upsert(store, tweet, now) {
  if (!matchesFormat(tweet)) return false;
  const fresh = normalize(tweet, now);
  const prev = store.posts[fresh.id];
  const history = prev?.history || [];
  if (!history.length || history[history.length - 1][1] !== fresh.views) {
    history.push([now, fresh.views]);
  }
  // Keep the last 150 points (19 days at 3-hour refreshes); "views gained
  // in 24h" only needs one.
  while (history.length > 150) history.shift();
  store.posts[fresh.id] = { ...fresh, firstSeenAt: prev?.firstSeenAt || now, history };
  return !prev;
}

// ------------------------------------------------------------------- build

function gainedSince(post, cutoff) {
  const h = post.history || [];
  if (h.length < 2) return 0;
  let base = h[0];
  for (const point of h) {
    if (point[0] <= cutoff) base = point;
    else break;
  }
  return Math.max(0, post.views - base[1]);
}

// exclude.json lets you hide posts or whole accounts from the board:
//   { "handles": ["someone"], "ids": ["2127243601809928271"] }
async function loadExclude() {
  try {
    const raw = JSON.parse(await readFile(EXCLUDE_PATH, "utf8"));
    return {
      handles: new Set((raw.handles || []).map((h) => String(h).replace(/^@/, "").toLowerCase())),
      ids: new Set((raw.ids || []).map(String)),
    };
  } catch {
    return { handles: new Set(), ids: new Set() };
  }
}

function buildPublic(store, now, intervalMin, exclude) {
  const dayAgo = new Date(Date.parse(now) - 24 * 3600 * 1000).toISOString();
  const posts = Object.values(store.posts)
    .filter((p) => p.views >= CONFIG.minViews)
    .filter((p) => !exclude.ids.has(p.id) && !exclude.handles.has(p.author.handle.toLowerCase()))
    .map(({ history, text, ...p }) => ({ ...p, gained24h: gainedSince({ ...p, history }, dayAgo) }))
    .sort((a, b) => b.views - a.views);

  const totalViews = posts.reduce((s, p) => s + p.views, 0);
  return {
    updatedAt: now,
    nextUpdateAt: intervalMin ? new Date(Date.parse(now) + intervalMin * 60_000).toISOString() : null,
    trendSince: CONFIG.since,
    trackingSince: store.firstRunAt || now,
    minViews: CONFIG.minViews,
    stats: {
      posts: posts.length,
      creators: new Set(posts.map((p) => p.author.handle.toLowerCase())).size,
      totalViews,
    },
    posts,
  };
}

// --------------------------------------------------------------------- run

// One run at a time: the server's timer and a manual `npm run fetch` must not
// overwrite each other's store. A lock older than 30 minutes is stale.
const LOCK_PATH = path.join(ROOT, "data", ".fetch.lock");
async function acquireLock() {
  await mkdir(path.dirname(LOCK_PATH), { recursive: true });
  try {
    await writeFile(LOCK_PATH, String(process.pid), { flag: "wx" });
    return true;
  } catch {
    try {
      const { mtimeMs } = await stat(LOCK_PATH);
      if (Date.now() - mtimeMs > 30 * 60_000) {
        await writeFile(LOCK_PATH, String(process.pid));
        return true;
      }
    } catch {}
    return false;
  }
}

export async function runFetch(opts = {}) {
  if (!(await acquireLock())) {
    console.log("[fetch] another update is already running; skipped");
    return null;
  }
  try {
    return await runFetchUnlocked(opts);
  } finally {
    await unlink(LOCK_PATH).catch(() => {});
  }
}

async function runFetchUnlocked({ backfill = false, intervalMin = null } = {}) {
  const started = Date.now();
  callCount = 0;
  const store = await loadStore();
  const now = new Date().toISOString();
  // A deep sweep once a day catches posts the quick runs missed.
  const deep = backfill || !store.lastDeepAt || Date.parse(now) - Date.parse(store.lastDeepAt) > 24 * 3600_000;
  const since = `since:${CONFIG.since}`;
  const knownBefore = new Set(Object.keys(store.posts));
  let added = 0;
  const take = (tweets) => tweets.forEach((t) => upsert(store, t, now) && added++);

  console.log(`[fetch] ${now} ${deep ? "deep" : "incremental"} run`);

  // 1. High-engagement posts first: "Top" search in engagement tiers digs out
  //    the viral ones that plain search buries.
  const tiers = deep
    ? [[50000, 3], [10000, 5], [2000, 8], [500, 8], [100, 8]]
    : [[5000, 1], [1000, 1], [200, 1]];
  for (const [minFaves, pages] of tiers) {
    take(await search(`${BASE_QUERY} min_faves:${minFaves} ${since}`, "Top", pages));
  }

  // 1b. Day by day: each day's top posts. Search returns only a few pages per
  //     query, so slicing by date reaches posts the tiers above miss. Deep
  //     runs walk every day since the trend began; incremental runs redo the
  //     last two days, where new viral posts appear.
  const days = [];
  const today = new Date(now.slice(0, 10) + "T00:00:00Z");
  const firstDay = deep ? new Date(CONFIG.since + "T00:00:00Z") : new Date(today - 86400_000);
  for (let d = new Date(today); d >= firstDay; d = new Date(d - 86400_000)) days.push(d);
  const ymd = (d) => d.toISOString().slice(0, 10);
  for (const d of days) {
    const next = new Date(+d + 86400_000);
    take(await search(`${BASE_QUERY} min_faves:50 since:${ymd(d)} until:${ymd(next)}`, "Top", deep ? 3 : 2));
  }

  // 2. Newest posts, so a post can be caught before it blows up. On
  //    incremental runs stop once a page is all posts we already track.
  const latestSince = deep ? since : `since:${new Date(Date.parse(now) - 2 * 86400_000).toISOString().slice(0, 10)}`;
  take(
    await search(`${BASE_QUERY} ${latestSince}`, "Latest", deep ? 15 : 8, (page) =>
      !deep && page.every((t) => knownBefore.has(String(t.id))),
    ),
  );

  // 3. Refresh view counts of the posts that matter most for the ranking.
  const refreshIds = Object.values(store.posts)
    .sort((a, b) => b.views - a.views)
    .slice(0, CONFIG.refreshTop)
    .filter((p) => p.updatedAt !== now)
    .map((p) => p.id);
  if (refreshIds.length) {
    const refreshed = await batchLookup(refreshIds);
    for (const t of refreshed) {
      if (store.posts[String(t.id)]) upsert(store, t, now);
    }
  }

  store.runs = (store.runs || 0) + 1;
  store.firstRunAt = store.firstRunAt || now;
  if (deep) store.lastDeepAt = now;
  store.lastRunAt = now;
  await writeJSON(STORE_PATH, store);
  const pub = buildPublic(store, now, intervalMin, await loadExclude());
  await writeJSON(PUBLIC_PATH, pub);

  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(
    `[fetch] done in ${secs}s: ${callCount} API calls, ${added} new posts, ` +
      `${Object.keys(store.posts).length} tracked, ${pub.stats.posts} on the board`,
  );
  return pub;
}

// Rebuild public/data.json from the store without calling any API.
export async function rebuild(intervalMin = null) {
  const store = await loadStore();
  const pub = buildPublic(store, store.lastRunAt || new Date().toISOString(), intervalMin, await loadExclude());
  await writeJSON(PUBLIC_PATH, pub);
  return pub;
}

// Run when called directly (also through the Desktop symlink), not when imported.
const isMain = (() => {
  try {
    return !!process.argv[1] && realpathSync(fileURLToPath(import.meta.url)) === realpathSync(process.argv[1]);
  } catch {
    return false;
  }
})();
if (isMain) {
  runFetch({ backfill: process.argv.includes("--backfill") }).catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
