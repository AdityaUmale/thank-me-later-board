// Serves the leaderboard page and keeps its data fresh. After each refresh it
// publishes the page to GitHub Pages (see publish.mjs).
//
//   node server.mjs                       http://localhost:4747, refresh every 3 hours
//   PORT=8080 REFRESH_MINUTES=60 node server.mjs

import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { runFetch, rebuild } from "./fetch.mjs";
import { publish } from "./publish.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(ROOT, "public");
const PORT = Number(process.env.PORT || 4747);
const HOST = process.env.HOST || "127.0.0.1";
const INTERVAL_MIN = Math.max(5, Number(process.env.REFRESH_MINUTES || 180));

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    let rel = decodeURIComponent(url.pathname);
    if (rel.endsWith("/")) rel += "index.html";
    const file = path.normalize(path.join(PUBLIC, rel));
    if (!file.startsWith(PUBLIC + path.sep)) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, {
      "Content-Type": TYPES[path.extname(file)] || "application/octet-stream",
      "Cache-Control": file.endsWith("data.json") ? "no-store" : "public, max-age=60",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
  }
});

let running = false;
async function refresh() {
  if (running) return;
  running = true;
  try {
    await runFetch({ intervalMin: INTERVAL_MIN });
    console.log(`[publish] ${await publish()}`);
  } catch (e) {
    console.error("[refresh] failed:", e.stderr?.trim() || e.message);
  } finally {
    running = false;
  }
}

async function minutesSinceLastRun() {
  try {
    const { mtimeMs } = await stat(path.join(ROOT, "data", "store.json"));
    return (Date.now() - mtimeMs) / 60_000;
  } catch {
    return Infinity;
  }
}

server.listen(PORT, HOST, async () => {
  console.log(`[server] leaderboard on http://localhost:${PORT} (refresh every ${INTERVAL_MIN} min)`);
  // Restarting should not cost an extra fetch: wait out the rest of the
  // current interval if the last run was recent.
  const since = await minutesSinceLastRun();
  const wait = Math.max(0, INTERVAL_MIN - since);
  await rebuild(INTERVAL_MIN).catch(() => {});
  const every = () => setInterval(refresh, INTERVAL_MIN * 60_000);
  if (wait === 0) {
    await refresh();
    every();
  } else {
    setTimeout(() => {
      refresh();
      every();
    }, wait * 60_000);
  }
});
