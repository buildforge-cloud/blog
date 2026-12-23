// The posts in src/content/posts/ keep the blog's standing rules, and the
// queued posts keep their dates (`QUEUED`, from the 24 Nov post on). Run with
// `npm test`.
//
// A scheduled post's date is only seen on the morning it should go live
// (CLAUDE.md "To schedule a post"), and a production build shows no page for
// it before then, so a wrong date or a draft flag stays silent until that day.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { parse } from "yaml";
import { PRODUCTS, retiredIn } from "./products.mjs";

const POSTS = new URL("../src/content/posts/", import.meta.url);
const PAGES = new URL("../src/content/pages/", import.meta.url);

// { data, body } of a Markdown file with YAML front matter, LF or CRLF.
const read = url => {
  const text = readFileSync(url, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  assert.ok(match, `${url.pathname}: no front matter`);
  return { data: parse(match[1]), body: match[2] };
};

// The files the content collections build: content.config.ts's glob,
// `**/[^_]*.{md,mdx}`, takes subfolders too and skips only a file whose own
// name starts with `_`.
const markdownIn = dir =>
  readdirSync(dir, { recursive: true })
    .filter(path => /(?:^|\/)[^_/][^/]*\.mdx?$/.test(path))
    .map(name => ({ name, ...read(new URL(name, dir)) }));

let postCache;
const posts = () => (postCache ??= markdownIn(POSTS));

const bySlug = slug => {
  const post = posts().find(p => p.data.slug === slug);
  assert.ok(post, `no post with slug ${slug} in src/content/posts/`);
  return post;
};

// The queued posts, oldest first, each at 07:00 UTC so the 07:05 scheduled
// deploy publishes it (blog#9), with its issue, which STRATEGY.md's Now
// must not name (blog#162). A post may leave this list once it is live.
// blog#106 moved the journey post (blog#104) to 24 Nov and every other one
// a week later.
// blog#167 put the ESRB post in the first free week, 15 Dec, and moved
// each one after it a week later. blog#170 put the Recall post in the first
// free week after the last, 9 Mar 2027.
const QUEUED = [
  ["building-an-ai-agent-team", "2026-11-24T07:00:00.000Z", "blog#104"],
  ["ai-written-tests-mutation-testing", "2026-12-01T07:00:00.000Z", "blog#58"],
  [
    "keep-visitor-input-out-of-logs-and-sentry",
    "2026-12-08T07:00:00.000Z",
    "blog#59",
  ],
  [
    "what-the-esrb-says-about-the-newest-ps5-games",
    "2026-12-15T07:00:00.000Z",
    "blog#167",
  ],
  [
    "copied-text-rebuilt-in-our-own-words",
    "2026-12-22T07:00:00.000Z",
    "blog#60",
  ],
  [
    "passing-tests-skipped-most-of-the-file",
    "2026-12-29T07:00:00.000Z",
    "blog#68",
  ],
  ["coding-agents-weekly-usage-limit", "2027-01-05T07:00:00.000Z", "blog#69"],
  ["search-youtube-comments-desktop", "2027-01-12T07:00:00.000Z", "blog#70"],
  [
    "split-a-large-file-in-five-safe-steps",
    "2027-01-19T07:00:00.000Z",
    "blog#72",
  ],
  [
    "17-downloads-a-plan-before-more-code",
    "2027-01-26T07:00:00.000Z",
    "blog#73",
  ],
  [
    "google-stopped-showing-our-site-in-a-day",
    "2027-02-02T07:00:00.000Z",
    "blog#75",
  ],
  [
    "secret-scanner-skipped-files-that-looked-like-archives",
    "2027-02-09T07:00:00.000Z",
    "blog#92",
  ],
  [
    "nightly-database-backups-write-only-ssh-key",
    "2027-02-16T07:00:00.000Z",
    "blog#93",
  ],
  [
    "skredda-what-it-does-and-one-lesson",
    "2027-02-23T07:00:00.000Z",
    "blog#81",
  ],
  [
    "iso-pathfinder-buddy-why-we-built-it",
    "2027-03-02T07:00:00.000Z",
    "blog#82",
  ],
  ["recall-idle-game-ai-memory", "2027-03-09T07:00:00.000Z", "blog#170"],
  [
    "indexnow-tell-bing-about-a-new-page-the-same-day",
    "2027-03-16T07:00:00.000Z",
    "blog#193",
  ],
];

const WEEK = 7 * 24 * 60 * 60 * 1000;

test("each queued post keeps its date", () => {
  for (const [slug, when] of QUEUED) {
    const { data } = bySlug(slug);
    assert.equal(new Date(data.pubDatetime).toISOString(), when, slug);
  }
});

// One a week at most (STRATEGY.md "Not doing"): a skipped week is fine.
test("each queued post is pinned a week or more after the one before", () => {
  for (let i = 1; i < QUEUED.length; i++) {
    const gap = Date.parse(QUEUED[i][1]) - Date.parse(QUEUED[i - 1][1]);
    assert.ok(gap >= WEEK, `${QUEUED[i][0]}: ${gap / 86400000} days`);
  }
});

test("each queued post is published and not featured", () => {
  for (const [slug] of QUEUED) {
    const { data } = bySlug(slug);
    assert.equal(data.draft, false, `${slug}: draft must be false`);
    assert.equal(data.featured, false, `${slug}: featured must be false`);
  }
});

// The first link in the body, as Markdown writes it: [text](url), not an
// image's ![alt](src).
const firstLink = body => body.match(/(?<!!)\[[^\]]*\]\(([^)\s]+)\)/)?.[1];

// A relative link is on the blog itself.
const hostOf = link => new URL(link, "https://blog.buildforge.cloud").host;

test("a product post links its product first", () => {
  for (const [slug, product] of [
    ["passing-tests-skipped-most-of-the-file", "ps-db.cloud"],
    ["search-youtube-comments-desktop", "commentfinder.buildforge.no"],
    ["split-a-large-file-in-five-safe-steps", "ps-db.cloud"],
    [
      "17-downloads-a-plan-before-more-code",
      "vedlikeholdsloggen.buildforge.no",
    ],
    ["google-stopped-showing-our-site-in-a-day", "ps-db.cloud"],
    [
      "secret-scanner-skipped-files-that-looked-like-archives",
      "iso.buildforge.no",
    ],
    ["iso-pathfinder-buddy-why-we-built-it", "iso.buildforge.no"],
    ["skredda-what-it-does-and-one-lesson", "skredda.no"],
    ["what-the-esrb-says-about-the-newest-ps5-games", "ps-db.cloud"],
    ["indexnow-tell-bing-about-a-new-page-the-same-day", "ps-db.cloud"],
  ]) {
    const link = firstLink(bySlug(slug).body);
    assert.equal(
      link && hostOf(link),
      product,
      `${slug}: first link is ${link}, not ${product}`
    );
  }
});

// Stefan's card 4497 (blog#81): the Skredda post ends with one next step,
// "try Skredda at skredda.no", and leaves out a line of his that he gave as
// context, not as text for the post.
test("the Skredda post ends by asking you to try it", () => {
  const { body } = bySlug("skredda-what-it-does-and-one-lesson");
  const last = body
    .trim()
    .split(/\n\s*\n/)
    .at(-1)
    .replace(/\s+/g, " ");
  assert.match(last, /\btry Skredda\b/i, `last paragraph: ${last}`);
  assert.match(last, /\]\(https:\/\/skredda\.no\/?\)/, `no link: ${last}`);
  assert.doesNotMatch(body, /\btrial\b/i, "the line card 4497 cut is back");
});

// The 17-downloads post set a reading for 1 December, judged by a doubling
// (blog#156). It gives the result before it goes live: when it was read, both
// ranges, and the verdict by that rule.
const DOWNLOADS_POST = "17-downloads-a-plan-before-more-code";

test("the 17-downloads post gives its reading, with the dates and the verdict", () => {
  const { body } = bySlug(DOWNLOADS_POST);
  const reading = body.split(/^## /m).at(-1).replace(/\s+/g, " ");
  for (const said of [
    "15 December",
    "18 September to 30 October",
    "1 to 30 November",
    "did not double",
  ])
    assert.ok(reading.includes(said), `its last section lacks "${said}"`);
});

test("the 17-downloads post does not end on a reading still to come", () => {
  const { data, body } = bySlug(DOWNLOADS_POST);
  const last = body
    .trim()
    .split(/\n\s*\n/)
    .at(-1)
    .replace(/\s+/g, " ");
  assert.doesNotMatch(last, /\bset for 1 December\b/, `it ends: ${last}`);
  assert.doesNotMatch(data.description, /next step is two readings/i);
});

// A post that says in its first three lines that AI wrote it and that Stefan
// edited it (blog#104). The lines are the body's first three non-empty ones,
// as the file wraps them, so a later edit can't push it further down. An MDX
// post's import lines are code, not text, so they do not count.
const ESM_IMPORT = /^import\s.*["'][^"']+["'];?\s*$/;

const topLines = body =>
  body
    .split("\n")
    .filter(line => line.trim() && !ESM_IMPORT.test(line))
    .slice(0, 3)
    .join(" ");

test("a post that says AI wrote it says so in its first three lines", () => {
  for (const slug of [
    "building-an-ai-agent-team",
    "what-the-esrb-says-about-the-newest-ps5-games",
    "recall-idle-game-ai-memory",
    "indexnow-tell-bing-about-a-new-page-the-same-day",
  ]) {
    const top = topLines(bySlug(slug).body);
    assert.match(top, /\bAI\b/, `${slug}: no "AI" in its first three lines`);
    assert.match(top, /\bedited\b/, `${slug}: no "edited" in them`);
  }
});

// An MDX post imports its pictures above the text (blog#170). A reader sees
// no import line, so it is not one of the three.
test("the first three lines skip an MDX import, and stop at the third", () => {
  const imports = [
    'import { Image } from "astro:assets";',
    'import first from "../../assets/images/recall/one.png";',
    'import second from "../../assets/images/recall/two.png";',
    'import third from "../../assets/images/recall/three.png";',
  ].join("\n");
  assert.match(
    topLines(`${imports}\n\nAI wrote this post. I edited it.\n`),
    /\bAI\b/,
    "the AI line after four imports"
  );
  assert.doesNotMatch(
    topLines("One.\n\nTwo.\n\nThree.\n\nAI wrote this post.\n"),
    /\bAI\b/,
    "the AI line as the fourth line of text"
  );
  // A wrapped line of text may start with the word.
  assert.doesNotMatch(
    topLines("I had to\nimport the save from a file\nby hand.\nAI wrote it.\n"),
    /\bAI\b/,
    "a line of text that starts with import"
  );
});

// The pictures in a post: a Markdown image, or an MDX `<Image>` tag, each
// with the alt text a screen reader says for it ("" when it has none).
const pictures = text => [
  ...[...text.matchAll(/!\[([^\]]*)\]\(/g)].map(([, alt]) => alt),
  ...[...text.matchAll(/<Image\b[^>]*>/g)].map(
    ([tag]) => tag.match(/\balt\s*=\s*"([^"]*)"/)?.[1] ?? ""
  ),
];

test("a picture counts with its alt text, and one without has none", () => {
  for (const [text, alts] of [
    ["![The board, full](shot.png)", ["The board, full"]],
    ["![](shot.png)", [""]],
    [
      '<Image src={shot} alt="The board, full" width={390} />',
      ["The board, full"],
    ],
    [
      '<Image\n  src={shot}\n  alt="The board"\n  width={390}\n/>',
      ["The board"],
    ],
    ['<Image src={shot} alt="" />', [""]],
    ["<Image src={shot} width={390} />", [""]],
    ["[a link](https://hysas.itch.io/recall)", []],
  ])
    assert.deepEqual(pictures(text), alts, text);
});

test("every picture in a post has alt text", () => {
  for (const { name, body } of posts())
    for (const alt of pictures(body))
      assert.ok(alt.trim(), `${name}: a picture with no alt text`);
});

// The Recall post (blog#170). Recall is a free game on itch.io, and the
// blog's /recall/ page (blog#169) is its standing page there.
const RECALL_POST = "recall-idle-game-ai-memory";

// How many times `text` links the blog's own /recall/ page, by its path or
// its full address. The game's page on itch.io and the studio's
// buildforge.cloud/recall are other pages.
const recallPageLinks = text =>
  (text.match(/\]\((?:https:\/\/blog\.buildforge\.cloud)?\/recall\/?\)/g) ?? [])
    .length;

test("a link to the blog's /recall/ page counts, and another Recall page's does not", () => {
  for (const [text, count] of [
    ["[its page](/recall/)", 1],
    ["[its page](https://blog.buildforge.cloud/recall/)", 1],
    ["[its page](/recall)", 1],
    ["[Recall](https://hysas.itch.io/recall)", 0],
    ["[the studio's page](https://buildforge.cloud/recall)", 0],
    ["[a post](/posts/recall-idle-game-ai-memory/)", 0],
    ["[questions](/recall-faq/)", 0],
  ])
    assert.equal(recallPageLinks(text), count, text);
});

test("the Recall post links the blog's /recall/ page exactly once", () => {
  const { data, body } = bySlug(RECALL_POST);
  const links = recallPageLinks(`${data.title}\n${data.description}\n${body}`);
  assert.equal(links, 1, `${links} links to /recall/`);
});

test("the Recall post's first link is the game's page on itch.io", () => {
  const link = firstLink(bySlug(RECALL_POST).body);
  assert.equal(link, "https://hysas.itch.io/recall", `first link is ${link}`);
});

test("the Recall post shows 3 pictures of the game", () => {
  const shown = pictures(bySlug(RECALL_POST).body);
  assert.equal(shown.length, 3, `${shown.length} pictures`);
});

// The game sends nothing, but itch.io's page counts the game's visitors, so a
// post may say the game itself sends nothing, never that nothing is
// collected or tracked (blog#170's review).
const nothingCollected = text =>
  /\bnothing\s+is\s+(?:collected|tracked)\b/i.test(text);

test("a claim that nothing is collected or tracked is found, a narrower one is not", () => {
  for (const [text, found] of [
    ["The ask is free, and nothing is tracked or sent.", true],
    ["Nothing is collected.", true],
    ["and nothing is\ncollected", true],
    ["The game itself sends nothing anywhere.", false],
    ["The itch.io page counts its own visitors.", false],
  ])
    assert.equal(nothingCollected(text), found, text);
});

test("no post that links Recall says nothing is collected or tracked", () => {
  let checked = 0;
  for (const { name, data, body } of posts()) {
    const text = `${data.title}\n${data.description ?? ""}\n${body}`;
    if (!text.includes("hysas.itch.io/recall")) continue;
    checked++;
    assert.ok(
      !nothingCollected(text),
      `${name}: says nothing is collected or tracked`
    );
  }
  assert.ok(checked >= 1, "no post links Recall");
});

test("no post or page has an em dash", () => {
  for (const { name, data, body } of [...posts(), ...markdownIn(PAGES)]) {
    const text = `${data.title}\n${data.description ?? ""}\n${body}`;
    assert.ok(!text.includes("—"), `${name}: an em dash`);
  }
});

// The products STRATEGY.md's Goal names, each at its public page
// (`tests/products.mjs`). The blog-post skill's link list is read only when a
// post is written, so the About page can go stale unseen (blog#1, blog#79).
// The name must be the link's own text.
test("the About page links each public product", () => {
  const { body } = read(new URL("about.md", PAGES));
  for (const [name, url] of PRODUCTS)
    assert.ok(
      body.includes(`[${name}](${url})`),
      `about.md: no link to ${name} at ${url}`
    );
});

// The free guard pack post (blog#159). The pack it is about is a public repo
// of the org. The paid Kit it names was a test that ended with no sign-ups
// (blog#180), so its page is gone and nothing here may link it.
const GUARD_POST = "claude-code-hooks-stop-agent-breaking-production";

// How many times `text` names the Kit's page, as a link or as bare text.
// Another page whose path starts with "kit" is not the Kit's page.
const kitLinks = text =>
  (text.match(/buildforge\.cloud\/kit(?![\w-])/g) ?? []).length;

test("a link to the Kit's page counts, and another page's does not", () => {
  for (const [text, count] of [
    ["[the page](https://buildforge.cloud/kit)", 1],
    ["https://buildforge.cloud/kit/ and buildforge.cloud/kit#price", 2],
    ["https://buildforge.cloud/kit-faq", 0],
    ["https://buildforge.cloud/kits", 0],
    ["https://buildforge.cloud/", 0],
  ])
    assert.equal(kitLinks(text), count, text);
});

test("no post, page, LinkedIn draft, STRATEGY.md or blog-post skill names the Kit's page", () => {
  for (const { name, data, body } of [...posts(), ...markdownIn(PAGES)])
    assert.equal(
      kitLinks(`${data.title}\n${data.description ?? ""}\n${body}`),
      0,
      name
    );
  for (const name of readdirSync(LINKEDIN).filter(n => n.endsWith(".md")))
    assert.equal(
      kitLinks(readFileSync(new URL(name, LINKEDIN), "utf8")),
      0,
      `docs/linkedin/${name}`
    );
  assert.equal(kitLinks(strategy), 0, "strategy/STRATEGY.md");
  const skill = "../.claude/skills/blog-post/SKILL.md";
  assert.equal(
    kitLinks(readFileSync(new URL(skill, import.meta.url), "utf8")),
    0,
    "the blog-post skill"
  );
});

test("the guard pack post ends on the Kit's test as over, and the free pack", () => {
  const last = bySlug(GUARD_POST).body.split("\n## ").at(-1);
  const text = last.replace(/\s+/g, " ");
  assert.match(text, /\bthe test has ended\b/);
  assert.doesNotMatch(text, /\b16 December\b/, "the old end date, as to come");
  assert.match(
    last,
    /\]\(https:\/\/github\.com\/buildforge-cloud\/buildforge-guards\/?\)/,
    "no link to the guard pack in the last section"
  );
});

test("the guard pack post keeps the date it went live", () => {
  const { data } = bySlug(GUARD_POST);
  assert.equal(
    new Date(data.pubDatetime).toISOString(),
    "2026-12-04T13:39:00.000Z"
  );
  assert.equal(data.modDatetime, undefined, "modDatetime moves it up the list");
});

test("the guard pack post links the public guard pack", () => {
  const { body } = bySlug(GUARD_POST);
  assert.match(
    body,
    /\]\(https:\/\/github\.com\/buildforge-cloud\/buildforge-guards\/?\)/,
    "no link to the guard pack's repo"
  );
});

test("the studio is Buildforge, never with the surname after it", () => {
  for (const said of ["Buildforge\nGulbrandsen", "BUILDFORGE GULBRANDSEN AS"])
    assert.deepEqual(retiredIn(said), ["Buildforge Gulbrandsen"], said);
  assert.deepEqual(retiredIn("Buildforge, run by Stefan M. Gulbrandsen"), []);
});

// Stefan's spelling is Buildforge, with a small f (2026-11-18, the
// executive's review of blog#160). Older pages still write BuildForge; this
// post does not.
test("the guard pack post writes Buildforge, never BuildForge", () => {
  const { data, body } = bySlug(GUARD_POST);
  const found = `${data.title}\n${data.description}\n${body}`.match(
    /BuildForge/g
  );
  assert.equal(found?.length ?? 0, 0, `BuildForge ${found?.length} times`);
});

// A product's old name or old host (`RETIRED` in `tests/products.mjs`). The
// ISO app was renamed, and left a copy under its old name on Lovable, after
// two queued posts had linked it there (blog#147). A LinkedIn draft is pasted
// as it is, so it is read too. Any mention fails, a historical one as well:
// a post that must name an old one on purpose needs an exception here first.
const LINKEDIN = new URL("../docs/linkedin/", import.meta.url);

test("no post, page, LinkedIn draft or STRATEGY.md uses a retired product name or host", () => {
  for (const { name, data, body } of [...posts(), ...markdownIn(PAGES)]) {
    const text = `${data.title}\n${data.description ?? ""}\n${body}`;
    assert.deepEqual(retiredIn(text), [], name);
  }
  for (const name of readdirSync(LINKEDIN).filter(n => n.endsWith(".md")))
    assert.deepEqual(
      retiredIn(readFileSync(new URL(name, LINKEDIN), "utf8")),
      [],
      `docs/linkedin/${name}`
    );
  assert.deepEqual(retiredIn(strategy), [], "strategy/STRATEGY.md");
});

// The org's public repos (`gh repo list buildforge-cloud --json
// name,visibility`). A link to any other one is a 404 for a reader. The
// guard pack went public on 2 Dec 2026 (blog#159).
const PUBLIC_REPOS = ["blog", "buildforge-guards"];

// The org repos `text` links that are not public, as "owner/repo". A repo
// starts under Hysas and moves to the org, so its old address redirects
// there. GitHub ignores the case of both. A sentence's full stop and a
// clone URL's `.git` are not part of the repo's name.
const privateRepoLinks = text =>
  [...text.matchAll(/github\.com\/(buildforge-cloud|hysas)\/([\w.-]+)/gi)]
    .map(([, owner, repo]) => [
      owner,
      repo.replace(/\.+$/, "").replace(/\.git$/i, ""),
    ])
    .filter(([, repo]) => !PUBLIC_REPOS.includes(repo.toLowerCase()))
    .map(([owner, repo]) => `${owner}/${repo}`);

test("a link to a public org repo passes, and one to any other repo fails", () => {
  for (const ok of [
    "https://github.com/buildforge-cloud/blog",
    "https://github.com/buildforge-cloud/buildforge-guards",
    "[the pack](https://github.com/Buildforge-Cloud/BuildForge-Guards/blob/main/docs/compose_guard.md)",
    "It is at https://github.com/buildforge-cloud/buildforge-guards.",
    "git clone https://github.com/buildforge-cloud/buildforge-guards.git",
  ])
    assert.deepEqual(privateRepoLinks(ok), [], ok);
  for (const [bad, found] of [
    ["https://github.com/buildforge-cloud/ps-db", "buildforge-cloud/ps-db"],
    [
      "git clone https://github.com/buildforge-cloud/ps-db.git",
      "buildforge-cloud/ps-db",
    ],
    [
      "https://github.com/buildforge-cloud/buildforge-guards-x",
      "buildforge-cloud/buildforge-guards-x",
    ],
    ["https://github.com/Hysas/agent-os/pull/1", "Hysas/agent-os"],
  ])
    assert.deepEqual(privateRepoLinks(bad), [found], bad);
});

// The title and description go out in RSS, meta tags and the share card
// too, so they are read with the body.
test("no post links to a private repo", () => {
  for (const { name, data, body } of posts())
    assert.deepEqual(
      privateRepoLinks(`${data.title}\n${data.description ?? ""}\n${body}`),
      [],
      name
    );
});

const strategy = readFileSync(
  new URL("../strategy/STRATEGY.md", import.meta.url),
  "utf8"
);

// A section's numbered steps ("1. ..."), each with its indented
// continuation lines, as one string. Its intro line and its `Source:` note
// name issues too, so they are left out: a step must name each one.
const stepsOf = section => {
  const steps = [];
  let open = false;
  for (const line of section.split("\n")) {
    if (/^\d+\.\s/.test(line)) steps.push(line);
    else if (open && /^\s+\S/.test(line)) steps.push(line.trim());
    else {
      open = false;
      continue;
    }
    open = true;
  }
  return steps.join("\n");
};

// Whether text names an issue ("blog#59"), also as "blog#59's", but not
// as part of a longer number ("blog#590").
const namesIssue = (text, issue) => new RegExp(`${issue}(?!\\d)`).test(text);

test("namesIssue reads blog#59 and blog#59's, not blog#590", () => {
  assert.equal(namesIssue("1. A post (blog#59).", "blog#59"), true);
  assert.equal(namesIssue("1. Add it to blog#59's post.", "blog#59"), true);
  assert.equal(namesIssue("1. A reading (blog#590).", "blog#59"), false);
});

// A queued post is written and merged, so it is no longer work to do: Now
// names none of them (blog#162). Before blog#162 this test asked the
// opposite, and the executive kept offering done post steps.
test("STRATEGY.md's Now names no queued post", () => {
  const start = strategy.indexOf("\n## Now");
  assert.notEqual(start, -1, "no ## Now section");
  const now = stepsOf(
    strategy.slice(start, strategy.indexOf("\n## ", start + 1))
  );
  const named = QUEUED.map(([, , issue]) => issue).filter(issue =>
    namesIssue(now, issue)
  );
  assert.deepEqual(named, [], "Now names a queued post's issue");
});

test("STRATEGY.md stays at 80 lines or fewer", () => {
  const lines = strategy.trimEnd().split("\n").length;
  assert.ok(lines <= 80, `STRATEGY.md has ${lines} lines`);
});
