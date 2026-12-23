// blog#194. After each deploy, scripts/indexnow.mjs tells IndexNow (Bing,
// and DuckDuckGo, which reads Bing's index) about the posts that went live in
// the last 24 hours, so a search engine knows a new post the day it goes up.
// These tests pin which posts count as new, the body the ping sends, and that
// no failure ever fails the deploy. No test makes a real HTTP request: `main`
// gets a fake `fetch`. Run with `npm test`.

import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import kebabcase from "lodash.kebabcase";
import slugify from "slugify";
import { parse } from "yaml";
import {
  buildBody,
  main,
  postsToPing,
  readPosts,
} from "../scripts/indexnow.mjs";

const HOUR = 60 * 60 * 1000;
const NOW = Date.parse("2026-12-29T07:06:00Z");
const at = ms => new Date(ms).toISOString();
const url = slug => `https://blog.buildforge.cloud/posts/${slug}/`;
const post = (slug, pubDatetime, extra = {}) => ({
  name: `${slug}.md`,
  data: { slug, pubDatetime, draft: false, ...extra },
});

const KEY = readFileSync(
  new URL("../public/indexnow-key.txt", import.meta.url),
  "utf8"
);

test("a post that went live an hour ago is pinged at its own URL", () => {
  assert.deepEqual(postsToPing([post("new-one", at(NOW - HOUR))], NOW), [
    url("new-one"),
  ]);
});

// postFilter.ts shows a post once `now > pubDatetime - scheduledPostMargin`,
// so the build that ran just before the ping already shows a post dated up to
// 15 minutes ahead. The ping takes the same posts (blog#194, question 1), or
// a post dated 07:10 would wait a day, and be lost if that run starts late.
// The margin is read from astro-paper.config.ts, so this test also fails
// when the config's margin and the script's drift apart.
const MARGIN = (() => {
  const config = readFileSync(
    new URL("../astro-paper.config.ts", import.meta.url),
    "utf8"
  );
  const expr = config.match(/scheduledPostMargin:\s*([\d\s*]+),/)?.[1];
  assert.ok(expr, "astro-paper.config.ts: no `scheduledPostMargin: a * b,`");
  return expr.split("*").reduce((product, n) => product * Number(n), 1);
})();

test("a post the build already shows is pinged: dated up to the margin ahead, not at it", () => {
  assert.deepEqual(
    postsToPing(
      [
        post("in-margin", at(NOW + MARGIN - 1)),
        post("at-margin", at(NOW + MARGIN)),
      ],
      NOW
    ),
    [url("in-margin")]
  );
});

test("a post exactly 24 hours old is pinged, one a millisecond older is not", () => {
  assert.deepEqual(
    postsToPing(
      [
        post("day", at(NOW - 24 * HOUR)),
        post("older", at(NOW - 24 * HOUR - 1)),
      ],
      NOW
    ),
    [url("day")]
  );
});

test("a draft is never pinged", () => {
  assert.deepEqual(
    postsToPing([post("draft", at(NOW - HOUR), { draft: true })], NOW),
    []
  );
});

test("a day with no new post gives an empty list", () => {
  assert.deepEqual(
    postsToPing(
      [
        post("last-week", at(NOW - 7 * 24 * HOUR)),
        post("next-week", at(NOW + 7 * 24 * HOUR)),
      ],
      NOW
    ),
    []
  );
});

// Unknown is not new: a date that cannot be read is never "within 24 hours".
test("a post whose date cannot be read is not pinged", () => {
  assert.deepEqual(
    postsToPing([post("words", "next Tuesday"), post("none", undefined)], NOW),
    []
  );
});

// The site takes a post's URL from its `slug`. With none, the URL comes from
// the file name through Astro's own slugger, so the script does not guess it.
test("a post without a slug is not pinged at a guessed URL", () => {
  assert.deepEqual(postsToPing([post(undefined, at(NOW - HOUR))], NOW), []);
});

// getPostPaths.ts puts a subfolder in the URL and drops a folder whose name
// starts with `_`.
test("a post in a subfolder is pinged under that folder, as the site builds it", () => {
  const nested = {
    name: "_hidden/notes/deep.md",
    data: { slug: "deep", pubDatetime: at(NOW - HOUR), draft: false },
  };
  assert.deepEqual(postsToPing([nested], NOW), [
    "https://blog.buildforge.cloud/posts/notes/deep/",
  ]);
});

// src/utils/slugify.ts, the rule getPostPaths.ts runs on each folder name.
const slugifyStr = name =>
  /[^\x00-\x7F]/.test(name) ? kebabcase(name) : slugify(name, { lower: true });

const inFolder = folder => ({
  name: `${folder}/x.md`,
  data: { slug: "x", pubDatetime: at(NOW - HOUR), draft: false },
});

// The script has no slugify (no node_modules on the runner), so a folder
// the site would rename gives no ping rather than a URL that does not exist.
test("a post in a folder the site would rename is not pinged", () => {
  for (const folder of ["Dev Notes", "dev_notes", "ärende", "Notes"])
    assert.deepEqual(postsToPing([inFolder(folder)], NOW), [], folder);
});

test("each folder the script puts in a URL is one the site's slugify leaves as it is", () => {
  const folders = [
    "notes",
    "2027",
    "dev-notes",
    "a--b",
    "-x",
    "x-",
    "Dev Notes",
  ];
  const pinged = folders.filter(f => postsToPing([inFolder(f)], NOW).length);
  for (const folder of pinged)
    assert.equal(
      slugifyStr(folder),
      folder,
      `${folder} is renamed by the site`
    );
  for (const folder of ["notes", "2027", "dev-notes"])
    assert.ok(pinged.includes(folder), `${folder} should be pinged`);
});

test("the body names the host, the key, where the key file is, and the URLs", () => {
  assert.deepEqual(buildBody("blog.buildforge.cloud", "k3y", [url("x")]), {
    host: "blog.buildforge.cloud",
    key: "k3y",
    keyLocation: "https://blog.buildforge.cloud/indexnow-key.txt",
    urlList: [url("x")],
  });
});

// IndexNow fetches keyLocation and compares the whole file with the key.
test("public/indexnow-key.txt holds a 32-character hex key and nothing else", () => {
  assert.match(
    KEY,
    /^[0-9a-f]{32}$/,
    `public/indexnow-key.txt is ${JSON.stringify(KEY)}`
  );
});

// The runner has no node_modules (the site builds inside Docker), so the
// script cannot use the `yaml` package. Its own reader must agree with it on
// every post there is.
test("the script reads each real post's slug, date and draft flag as yaml does", () => {
  const dir = new URL("../src/content/posts/", import.meta.url);
  const files = readdirSync(dir, { recursive: true }).filter(path =>
    /(?:^|\/)[^_/][^/]*\.mdx?$/.test(path)
  );
  const byScript = readPosts(dir);
  assert.equal(byScript.length, files.length, "one entry per post file");
  for (const name of files) {
    const text = readFileSync(new URL(name, dir), "utf8");
    const want = parse(text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)[1]);
    const got = byScript.find(p => p.name === name)?.data ?? {};
    for (const key of ["slug", "pubDatetime", "draft"])
      assert.equal(got[key], want[key], `${name}: ${key}`);
  }
});

const fixtureDir = (t, files) => {
  const dir = mkdtempSync(join(tmpdir(), "indexnow-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    writeFileSync(join(dir, name), text);
  }
  return pathToFileURL(`${dir}/`);
};

const markdown = ({ slug, pubDatetime, draft = false }, eol = "\n") =>
  [
    "---",
    "title: A post",
    `slug: ${slug}`,
    `pubDatetime: ${pubDatetime}`,
    `draft: ${draft}`,
    "---",
    "",
    "Text.",
    "",
  ].join(eol);

test("the reader takes quoted values, CRLF and odd file names, and skips what the site does not build", t => {
  const dir = fixtureDir(t, {
    "crlf.md": markdown(
      { slug: '"quoted-slug"', pubDatetime: "'2026-12-29T07:00:00Z'" },
      "\r\n"
    ),
    "draft.mdx": markdown({
      slug: "a-draft",
      pubDatetime: "2026-12-29T07:00:00Z",
      draft: true,
    }),
    "plain.md": "No front matter here.\n",
    "_skipped.md": markdown({ slug: "skipped", pubDatetime: "2026-12-29" }),
    "odd #1 ø.md": markdown({ slug: "odd", pubDatetime: "2026-12-29" }),
  });
  const byName = Object.fromEntries(readPosts(dir).map(p => [p.name, p.data]));
  assert.equal(byName["crlf.md"].slug, "quoted-slug");
  assert.equal(byName["crlf.md"].pubDatetime, "2026-12-29T07:00:00Z");
  assert.equal(byName["crlf.md"].draft, false);
  assert.equal(byName["draft.mdx"].draft, true);
  assert.equal(byName["plain.md"].slug, undefined);
  assert.equal(byName["odd #1 ø.md"]?.slug, "odd", "a space, # or ø in a name");
  assert.ok(
    !("_skipped.md" in byName),
    "a file whose name starts with _ is not built"
  );
});

test("the script needs no package, since the runner has no node_modules", () => {
  const source = readFileSync(
    new URL("../scripts/indexnow.mjs", import.meta.url),
    "utf8"
  );
  const specifiers = [
    ...source.matchAll(/\bfrom\s+["']([^"']+)["']/g),
    ...source.matchAll(/\bimport\s*\(?\s*["']([^"']+)["']/g),
  ].map(m => m[1]);
  assert.deepEqual(
    specifiers.filter(s => !s.startsWith("node:")),
    [],
    "scripts/indexnow.mjs may import only node: built-ins"
  );
});

const fakeFetch = respond => {
  const calls = [];
  const fetch = async (target, init) => {
    calls.push({ target: String(target), init });
    return respond();
  };
  return { fetch, calls };
};

const run = async (t, { files, respond, keyFile }) => {
  const postsDir = fixtureDir(t, files);
  const { fetch, calls } = fakeFetch(respond);
  const lines = [];
  const code = await main({
    now: NOW,
    fetch,
    log: line => lines.push(String(line)),
    postsDir,
    ...(keyFile ? { keyFile: new URL(keyFile, postsDir) } : {}),
  });
  return { code, calls, lines };
};

const NEW_AND_OLD = {
  "new.md": markdown({ slug: "new", pubDatetime: at(NOW - HOUR) }),
  "old.md": markdown({ slug: "old", pubDatetime: at(NOW - 72 * HOUR) }),
};

test("with a new post, the ping POSTs the body as JSON to IndexNow, with the file's key", async t => {
  const { code, calls } = await run(t, {
    files: NEW_AND_OLD,
    respond: () => new Response(null, { status: 202 }),
  });
  assert.equal(code, 0);
  assert.equal(calls.length, 1, "one request");
  const [{ target, init }] = calls;
  assert.equal(target, "https://api.indexnow.org/IndexNow");
  assert.equal(init.method, "POST");
  assert.match(
    new Headers(init.headers).get("content-type") ?? "",
    /^application\/json\b/
  );
  assert.deepEqual(JSON.parse(init.body), {
    host: "blog.buildforge.cloud",
    key: KEY,
    keyLocation: "https://blog.buildforge.cloud/indexnow-key.txt",
    urlList: [url("new")],
  });
});

// A hung API must end in the script, well inside the step's 2 minutes.
test("the request carries an abort signal, so a hung API cannot hold the step", async t => {
  const { calls } = await run(t, {
    files: NEW_AND_OLD,
    respond: () => new Response(null, { status: 200 }),
  });
  assert.ok(calls[0]?.init?.signal instanceof AbortSignal);
});

// The measure (blog#194): on a post's day the deploy log shows the status.
test("an accepted ping prints its status code on one line", async t => {
  const { code, lines } = await run(t, {
    files: NEW_AND_OLD,
    respond: () => new Response(null, { status: 202 }),
  });
  assert.equal(code, 0);
  assert.equal(lines.length, 1, lines.join(" | "));
  assert.match(lines[0], /\b202\b/);
  assert.doesNotMatch(lines[0], /warning/i);
});

test("with no new post, nothing is sent and the log says so", async t => {
  const { code, calls, lines } = await run(t, {
    files: { "old.md": NEW_AND_OLD["old.md"] },
    respond: () => new Response(null, { status: 200 }),
  });
  assert.equal(code, 0);
  assert.equal(calls.length, 0, "no request");
  assert.equal(lines.length, 1, lines.join(" | "));
  assert.match(lines[0], /no new post today/);
});

// A failed ping leaves the deploy green, so its line is a `::warning::`
// annotation, which GitHub shows on the run's summary page.
test("a network error is one line and exit code 0", async t => {
  const { code, lines } = await run(t, {
    files: NEW_AND_OLD,
    respond: () => {
      throw new TypeError("fetch failed\ncause: ECONNRESET");
    },
  });
  assert.equal(code, 0);
  assert.equal(lines.length, 1, lines.join(" | "));
  assert.doesNotMatch(lines[0], /\n/);
  assert.match(lines[0], /^::warning::.*fetch failed/);
});

test("a refused ping is one line with its status, and exit code 0", async t => {
  const { code, lines } = await run(t, {
    files: NEW_AND_OLD,
    respond: () =>
      new Response("Key not valid\nfor this host", { status: 403 }),
  });
  assert.equal(code, 0);
  assert.equal(lines.length, 1, lines.join(" | "));
  assert.doesNotMatch(lines[0], /\n/);
  assert.match(lines[0], /^::warning::.*\b403\b/);
});

// An error page can be long. The line keeps only its start.
test("a refusal with a long error page is still one short line", async t => {
  const { lines } = await run(t, {
    files: NEW_AND_OLD,
    respond: () => new Response("<html>" + "x ".repeat(5000), { status: 500 }),
  });
  assert.equal(lines.length, 1, lines.join(" | "));
  assert.ok(lines[0].length < 400, `${lines[0].length} characters`);
});

test("a missing key file is one line and exit code 0, and nothing is sent", async t => {
  const { code, calls, lines } = await run(t, {
    files: NEW_AND_OLD,
    respond: () => new Response(null, { status: 200 }),
    keyFile: "no-such-key.txt",
  });
  assert.equal(code, 0);
  assert.equal(calls.length, 0, "no request");
  assert.equal(lines.length, 1, lines.join(" | "));
  assert.match(lines[0], /^::warning::/);
});
