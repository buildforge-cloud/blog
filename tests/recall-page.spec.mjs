// /recall is the blog's one lasting page on Recall, a free incremental game
// on itch.io (blog#169). A reader who searched for the game lands on it cold,
// so it must say what Recall is, show it, and send them to the play link,
// with no sign-up step. It is found through search and the sitemap, not the
// menu: the header and footer stay as they were.
//
// Run: `npm run build && npm run test:pages`.

import { test, expect } from "@playwright/test";

const ITCH = "https://hysas.itch.io/recall";
const main = page => page.locator("#main-content");

test.beforeEach(async ({ page }) => {
  const res = await page.goto("/recall/");
  expect(res?.status(), "/recall/ does not answer 200").toBe(200);
});

test("the page has a title and description in plain search words", async ({
  page,
}) => {
  await expect(page).toHaveTitle(/^Recall.*free incremental game/i);
  const description = await page
    .locator('meta[name="description"]')
    .getAttribute("content");
  expect(description, "no meta description").toMatch(/Recall/);
  expect(description).toMatch(/free/i);
  expect(description).toMatch(/itch\.io/);
});

test("the itch.io link is there twice: near the top and at the end", async ({
  page,
}) => {
  const links = main(page).locator(`a[href="${ITCH}"]`);
  await expect(
    links,
    "the itch.io link is not there exactly twice"
  ).toHaveCount(2);
  // Any other link to the game (its comments, say) would make a third.
  await expect(main(page).locator('a[href*="itch.io/recall"]')).toHaveCount(2);

  const before = (a, b) =>
    a.evaluate(
      (x, y) =>
        !!(x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING),
      b
    );
  const firstHeading = main(page).locator("h2").first();
  const lastImage = main(page).locator("img").last();
  expect(
    await before(links.first(), await firstHeading.elementHandle()),
    "the first itch.io link is not above the first heading"
  ).toBe(true);
  expect(
    await before(
      await lastImage.elementHandle(),
      await links.last().elementHandle()
    ),
    "the last itch.io link is not below the last picture"
  ).toBe(true);
});

test("the cover and 3 screenshots load, each with alt text", async ({
  page,
}) => {
  const images = main(page).locator("img");
  await expect(images).toHaveCount(4);
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    const alt = (await img.getAttribute("alt")) ?? "";
    expect(alt.trim().length, `an image has no alt text`).toBeGreaterThan(20);
    await expect
      .poll(() => img.evaluate(el => el.complete && el.naturalWidth), {
        message: `${alt} did not load`,
      })
      .toBeGreaterThan(0);
  }
});

test("the page asks for nothing: no form, field or sign-up", async ({
  page,
}) => {
  await expect(main(page).locator("form, input, textarea, select")).toHaveCount(
    0
  );
});

test("the menu and footer do not link the page", async ({ page }) => {
  await expect(
    page.locator('header a[href*="recall"], footer a[href*="recall"]')
  ).toHaveCount(0);
});

test("the sitemap lists /recall/ and robots.txt does not block it", async ({
  request,
}) => {
  const index = await (await request.get("/sitemap-index.xml")).text();
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    m => new URL(m[1]).pathname
  );
  expect(maps.length, "the sitemap index names no sitemap").toBeGreaterThan(0);
  const urls = [];
  for (const path of maps) {
    const xml = await (await request.get(path)).text();
    urls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
  }
  expect(urls, "the sitemap has no /recall/").toContain(
    "https://blog.buildforge.cloud/recall/"
  );

  const robots = await (await request.get("/robots.txt")).text();
  const disallows = [...robots.matchAll(/^Disallow:\s*(\S*)/gim)].map(
    m => m[1]
  );
  expect(
    disallows.filter(rule => rule && "/recall/".startsWith(rule)),
    "robots.txt blocks /recall/"
  ).toEqual([]);
});
