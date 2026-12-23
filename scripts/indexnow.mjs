// blog#194. Tells IndexNow about the posts that went live in the last 24
// hours, so a search engine knows a new post the day it goes up and need not
// wait for its own crawl. Bing reads IndexNow, and DuckDuckGo uses Bing's
// index; Google and Brave do not read it. ps·db does the same for its pages.
//
// deploy.yml runs it after the health check, on the self-hosted runner:
//
//     node scripts/indexnow.mjs
//
// ⚠️ The runner has no node_modules (the site builds inside Docker), so this
// file imports only node: built-ins and reads the front matter itself.
//
// ⚠️ Nothing here fails the deploy: the site is live by the time it runs. A
// missing key file, a network error or a non-2xx answer is one `::warning::`
// line and exit code 0.

import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "blog.buildforge.cloud";
const ENDPOINT = "https://api.indexnow.org/IndexNow";
const POSTS_DIR = new URL("../src/content/posts/", import.meta.url);
// public/ is the site root, so this is https://blog.buildforge.cloud/indexnow-key.txt.
const KEY_FILE = new URL("../public/indexnow-key.txt", import.meta.url);

const DAY_MS = 24 * 60 * 60 * 1000;
// astro-paper.config.ts's `scheduledPostMargin`: the build shows a post dated
// up to this far ahead. tests/indexnow.test.mjs reads the config and fails
// if the two differ.
const MARGIN_MS = 15 * 60 * 1000;
// Well inside the step's 2-minute bound.
const TIMEOUT_MS = 30_000;

// The files the content collection builds: content.config.ts's glob,
// `**/[^_]*.{md,mdx}`, takes subfolders too and skips only a file whose own
// name starts with `_` (the same filter as tests/posts.test.mjs).
const POST_FILE = /(?:^|\/)[^_/][^/]*\.mdx?$/;
const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/;

const unquote = text => text.match(/^(["'])(.*)\1$/)?.[2] ?? text;

// The three fields the ping needs, from a post's YAML front matter. Each is
// a top-level `key: value` line in every post; tests/indexnow.test.mjs checks
// this reader against the `yaml` package on every real post.
const frontMatter = text => {
  const data = {};
  const block = text.match(FRONT_MATTER)?.[1] ?? "";
  for (const line of block.split(/\r?\n/)) {
    const field = line.match(/^(slug|pubDatetime|draft):(.*)$/);
    if (!field) continue;
    const value = unquote(field[2].trim());
    // Any draft value but `false` keeps the post out: never ping a maybe.
    data[field[1]] = field[1] === "draft" ? value !== "false" : value;
  }
  return data;
};

export const readPosts = (dir = POSTS_DIR) => {
  const base = fileURLToPath(dir);
  return readdirSync(base, { recursive: true })
    .filter(name => POST_FILE.test(name))
    .map(name => ({
      name,
      data: frontMatter(readFileSync(join(base, name), "utf8")),
    }));
};

// A folder name that the site's slugify (src/utils/slugify.ts) leaves as it
// is. The script has no slugify, so a post in any other folder gets no URL.
const SLUG_SHAPED = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// getPostPaths.ts: the post's folders below src/content/posts/, less any
// whose name starts with `_`, then its slug. Null when a folder would be
// renamed by the site.
const postUrl = (name, slug) => {
  const folders = name
    .split("/")
    .slice(0, -1)
    .filter(folder => !folder.startsWith("_"));
  if (!folders.every(folder => SLUG_SHAPED.test(folder))) return null;
  return `https://${HOST}/posts/${[...folders, slug].join("/")}/`;
};

// The posts the build that ran just before this already shows (postFilter.ts:
// dated less than `scheduledPostMargin` ahead) and that are at most a day
// old. A date that cannot be read is never new.
export const postsToPing = (posts, now) =>
  posts
    .filter(({ data }) => {
      const age = now - Date.parse(data.pubDatetime);
      return (
        Boolean(data.slug) && !data.draft && age > -MARGIN_MS && age <= DAY_MS
      );
    })
    .map(({ name, data }) => postUrl(name, data.slug))
    .filter(Boolean);

export const buildBody = (host, key, urls) => ({
  host,
  key,
  keyLocation: `https://${host}/indexnow-key.txt`,
  urlList: urls,
});

// Another server's text on one line: GitHub reads a line that starts with
// `::` as a command.
const oneLine = text =>
  String(text).split(/\s+/).join(" ").trim().slice(0, 200);

export async function main({
  now = Date.now(),
  fetch = globalThis.fetch,
  log = line => process.stdout.write(`${line}\n`),
  postsDir = POSTS_DIR,
  keyFile = KEY_FILE,
} = {}) {
  try {
    const urls = postsToPing(readPosts(postsDir), now);
    if (urls.length === 0) {
      log("IndexNow: no new post today, nothing sent.");
      return 0;
    }
    const body = buildBody(HOST, readFileSync(keyFile, "utf8"), urls);
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      const text = oneLine(await response.text());
      log(
        `::warning::IndexNow answered ${response.status} (${text}), so it did not take ${urls.join(" ")}`
      );
      return 0;
    }
    log(`IndexNow answered ${response.status} for ${urls.join(" ")}`);
  } catch (error) {
    log(`::warning::IndexNow was not told (${oneLine(error)}).`);
  }
  return 0;
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  process.exitCode = await main();
