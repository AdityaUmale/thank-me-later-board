// Publishes public/ to the gh-pages branch of this repo's `origin`, which
// GitHub Pages serves. Each publish replaces the branch with one fresh commit,
// so the repo does not grow by a data snapshot every 30 minutes.
//
//   node publish.mjs     publish now
//
// server.mjs calls publish() after every refresh. It does nothing when the
// project has no `origin` remote, or when PUBLISH=0.

import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, rm, cp, writeFile } from "node:fs/promises";
import { realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import path from "node:path";

const run = promisify(execFile);
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const BRANCH = "gh-pages";

async function git(args, cwd = ROOT) {
  const { stdout } = await run("git", args, { cwd, timeout: 120_000 });
  return stdout.trim();
}

export async function publish() {
  if (process.env.PUBLISH === "0") return "skipped (PUBLISH=0)";
  const remote = await git(["remote", "get-url", "origin"]).catch(() => "");
  if (!remote) return "skipped (no origin remote)";
  const name = await git(["config", "user.name"]).catch(() => "Thank Me Later Board");
  const email = await git(["config", "user.email"]).catch(() => "");

  const dir = await mkdtemp(path.join(tmpdir(), "tml-pages-"));
  try {
    await cp(path.join(ROOT, "public"), dir, { recursive: true, filter: (src) => !src.endsWith(".tmp") });
    await writeFile(path.join(dir, ".nojekyll"), "");
    await git(["init", "-q", "-b", BRANCH], dir);
    await git(["add", "-A"], dir);
    await git(["-c", `user.name=${name}`, "-c", `user.email=${email}`, "commit", "-q", "-m", "Update board data"], dir);
    // Sign in with the GitHub CLI's login for this push only.
    await git(["-c", "credential.helper=", "-c", "credential.helper=!gh auth git-credential", "push", "-q", "--force", remote, `${BRANCH}:${BRANCH}`], dir);
    return "published";
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  publish().then(
    (r) => console.log(`[publish] ${r}`),
    (e) => {
      console.error(`[publish] failed: ${e.stderr?.trim() || e.message}`);
      process.exit(1);
    },
  );
}
