// No built page or script ships analytics (blog#17), and no page asks a host
// other than its own (blog#158). The blog has none, by choice. The PostHog
// snippet it carried from 2026-08-07 never ran: Astro printed it as a string,
// and nothing read what the build shipped. The first test reads it.
// A name match finds only the trackers it names, so the second test opens
// every page in the browser and fails on a request to any host but the
// page's own, unless `allowedHosts` names it with a why.
// tests/analytics.mjs decides both; tests/analytics.test.mjs checks it.
//
// Run: `npm run build && npm run test:pages`.

import { test, expect } from "@playwright/test";
import { readdirSync, readFileSync } from "node:fs";
import { offSite, trackersIn } from "./analytics.mjs";

const dist = new URL("../dist/", import.meta.url);
const files = readdirSync(dist, { recursive: true }).filter(file =>
  /\.(html|js)$/.test(file)
);

test("no built page or script loads analytics", () => {
  expect(files, "the walk found no home page").toContain("index.html");
  expect(
    files.filter(file => file.startsWith("posts/")).length,
    "the walk found no post"
  ).toBeGreaterThan(0);
  expect(
    files.filter(file => file.endsWith(".js")).length,
    "the walk found no script"
  ).toBeGreaterThan(0);

  const found = files.flatMap(file =>
    trackersIn(file, readFileSync(new URL(file, dist), "utf8")).map(
      excerpt => `${file}: ${excerpt}`
    )
  );
  expect(found, `analytics in the build:\n  ${found.join("\n  ")}`).toEqual([]);
});

// Every page in the sitemap, read from the build this run serves.
const sitemap = readFileSync(new URL("sitemap-0.xml", dist));
const pages = [...sitemap.toString().matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname
);
const isPost = /^\/posts\/(?!\d+\/$)[^/]+\/$/;

// Each request the page makes off the site, from before its first byte.
// Nothing leaves the machine: every request to another host is aborted, an
// allowed one too, so a beacon never fires and giscus's iframe never loads
// (what giscus itself loads is giscus's own page, not this one's).
async function watchRequests(page, baseURL) {
  const own = new URL(baseURL).host;
  const found = [];
  page.on("request", request => {
    if (offSite(request.url(), baseURL)) {
      found.push(`${request.resourceType()} ${request.url()}`);
    }
  });
  await page.route(
    url => url.host !== own,
    route => route.abort()
  );
  return found;
}

// Load the page, then scroll to its end, so a lazy image or a script that
// waits for the reader is asked for too.
async function visit(page, path) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight)
  );
  await page.waitForLoadState("networkidle");
}

const report = found => `requests off the site:\n  ${found.join("\n  ")}`;

for (const path of [...pages, "/no-such-page/"]) {
  test(`${path} asks no other host`, async ({ page, baseURL }) => {
    const found = await watchRequests(page, baseURL);
    await visit(page, path);
    expect(found, report(found)).toEqual([]);
  });
}

// Search for a word from a post's own URL, so results (and their images and
// fragments) load.
test("search with results asks no other host", async ({ page, baseURL }) => {
  const found = await watchRequests(page, baseURL);
  const word = pages
    .find(path => isPost.test(path))
    .split("/")[2]
    .split("-")
    .sort((a, b) => b.length - a.length)[0];
  await visit(page, `/search/?q=${word}`);
  await expect(page.locator(".pagefind-ui__result").first()).toBeVisible();
  expect(found, report(found)).toEqual([]);
});

// The check must see a tracker it has never heard of. The built home page,
// served with one more <script> in its <head>, must fail it.
test("a page that loads a third-party script fails the check", async ({
  page,
  baseURL,
}) => {
  const tracker = "https://stats.example/script.js";
  await page.route(
    url => url.pathname === "/" && url.host === new URL(baseURL).host,
    async route => {
      const response = await route.fetch();
      const body = (await response.text()).replace(
        "</head>",
        `<script defer src="${tracker}"></script></head>`
      );
      await route.fulfill({ response, body });
    }
  );
  const found = await watchRequests(page, baseURL);
  await visit(page, "/");
  expect(found.join("\n"), "the check missed the fixture's script").toContain(
    tracker
  );
});

test("the walk covers the home page and the posts", () => {
  expect(pages, "the sitemap walk lost the home page").toContain("/");
  expect(
    pages.filter(path => isPost.test(path)).length,
    "no post pages"
  ).toBeGreaterThan(0);
});
