## What this is

Stefan's dev journey blog — documenting building AI-generated apps. Live at
[blog.buildforge.cloud](https://blog.buildforge.cloud). Built on
[Astro](https://astro.build) + the [AstroPaper](https://github.com/satnaing/astro-paper)
theme (scaffolded 2026-08-07), with theme demo content/branding stripped out.

This repo is part of the buildforge.cloud fleet — see `~/.claude/CLAUDE.md` (the
user's global, cross-project instructions) for the shared server/deploy conventions.
That file is the source of truth for anything spanning multiple projects (Traefik,
the self-hosted runner, Cloudflare); this file only covers what's specific to `blog`.

**This repo is public, on purpose** — see "Comments" below for why. Every
other buildforge.cloud repo is private but one: buildforge-guards, the guard
pack, public since 2 Dec 2026 (blog#159), so a post may link it. The runner
rule holds for both. See `~/.claude/CLAUDE.md`'s "Public repos and the
self-hosted runner" section for the org-wide runner-policy consequence it had (already fixed, but
**read that section before adding any new workflow to this repo** that might run on
`self-hosted` — a public repo takes PRs from anyone, and a `pull_request`-triggered
self-hosted job would be reachable by a stranger).

## Writing a post

No admin panel / CMS — this is a git-based static site. To publish:

1. Add a Markdown or MDX file under `src/content/posts/` (use `hello-world.md` as a
   frontmatter template: `author`, `pubDatetime`, `title`, `slug`, `featured`, `draft`,
   `tags`, `description` — see `src/content.config.ts` for the full schema).
   Set `featured: false`; no post is featured (blog#62). A featured post sits
   above every newer one on the front page, and `tests/front-page.spec.mjs`
   (in `npm run test:pages`) fails when `/` and `/posts/` start with
   different posts. `tests/posts.test.mjs` (in `npm test`) fails on an em
   dash in any post or page, a link in a post's title, description or body
   to an org repo not in its `PUBLIC_REPOS` (`blog`, `buildforge-guards`; a
   repo that goes public gets a line there and a near-miss pair test), and a
   queued post whose date, `draft` or `featured` changes. The studio is
   Buildforge, small f (Stefan, 2026-11-18), and the test holds the guard
   pack post to it; the About page, `STRATEGY.md`, the blog-post skill and
   `src/i18n/lang/en.ts` still write BuildForge.
   Its `QUEUED` list pins each queued post from the 24 Nov one on, at least a
   week apart, with its issue: a new queued post gets a line there, and may
   leave it once it is live. A written post is not work to do, so the test
   fails when STRATEGY.md's Now names the issue of any post in `QUEUED`
   (blog#162; until then it asked Now to name each one, and written posts
   kept coming back as open steps). It reads only Now's numbered steps (a
   step may wrap onto indented lines), so the intro line and `Source:` note
   may cite a queued post. `blog#59` and `blog#59's` count as naming #59,
   `blog#590` does not.
2. Preview: `npm run dev` → https://dev.buildforge.cloud/absproxy/5177/ (live reload),
   or `npm run build && npm run preview` for an exact production build.
3. Write it with `draft: false` from the start. This theme hides drafts in
   `npm run dev` too, so a `draft: true` post cannot be previewed at all. The real
   gate is the push to `main`: do not push until the post is ready. (Stefan's
   correction, 2026-09-10.)
4. Commit and push to `main` — `deploy.yml` rebuilds and redeploys automatically via
   the org's self-hosted runner, live within about a minute.

**A post with pictures is `.mdx`** (blog#170 was the first). It imports each
picture from `src/assets/<project>/`, the one copy the project's own page uses
too, and shows it with `astro:assets`' `<Image>`, with a `width` (390 for a
phone shot) and `densities={[1, 2]}`. A Markdown image shows at the file's own
width, so a 780 px phone shot fills two desktop screens. The theme already
centres, borders and zooms post pictures (`typography.css`, the post page's
script). MDX reads a bare `<` or `{` as code, and `.prettierignore` skips
`*.mdx`, so wrap its lines by hand. `tests/posts.test.mjs` fails on a picture
with no alt text, and its "AI in the first three lines" check skips imports.

**`/recall/` is a standing page like About, not a post** (blog#169):
`src/content/pages/recall.mdx`, rendered by `src/pages/recall.astro`, its
pictures in `src/assets/recall/`, copied from recall's `docs/itch/`. Its facts
come from that README's page text alone, with no layer count, as the live
itch.io page lags the README. It is MDX so each phone shot is an `Image` 300 px
wide. `tests/recall-page.spec.mjs` (in `npm run test:pages`) allows exactly two
links to the game on itch.io, near the top and at the end: a third, a
`#comments` link too, fails. Copy the screenshots in again when recall's change.

**What a post is for** (Stefan, decision 1245, 2026-10-12): the blog's main job
is to get the products seen, and a post must still read as a person wrote it.
The blog-post skill's identity block holds the rules (blog#53): a title in the
words a searcher types, the product linked at its first mention, short plain
sentences, no em dash and no sales pitch. `tests/blog-post-skill.test.mjs`
fails if the old "not traffic" or "not selling" text comes back.

To retitle a live post, change only `title` and `description`. The URL comes
from `slug`, so it stays, and the OG image is rebuilt with the new title. When
a later post shows an old claim was wrong, the old post gets one italic first
paragraph, `_Update, <month> <year>: ..._`, that says what was wrong and links
the newer post. Do not rewrite the old body (blog#52).

**A post's LinkedIn draft** (blog#104) is `docs/linkedin/<slug>.md`, named
after the post's slug, the text as pasted with one paragraph per line. Stefan
edits and posts it himself; nothing in the repo posts it. `tests/linkedin.mjs`
holds its rules and `tests/linkedin.test.mjs` (in `npm test`) runs them: a
published post with that slug (read as YAML, so a `draft: true` post or a
`_`-named file has none), 120 to 200 words (the URL and each hashtag count as
one), "AI" in the first paragraph, the post's URL as the last line, 3 hashtags
at most (a tag needs a letter, so `#104` is none) and no em dash. Its
`REQUIRED` list keeps an empty folder from passing. The link answers 404 until
the post's date, so the draft is posted after it. A post that opens by saying
AI wrote it and Stefan "edited" it goes on the list in `tests/posts.test.mjs`
that checks its first three non-empty body lines (blog#104's post is first).

**A LinkedIn Article** (blog#107) is `docs/linkedin/<slug>-article.md`, with
its cover `<slug>-cover.png`; `ARTICLES` in `tests/linkedin.test.mjs` lists
the ones that must exist. Then `<slug>.md` is the Article's share text, not a
link post: the Article's hook first, then an AI line of its own that names
both texts ("AI wrote this and the article. I edited."; the Article's own
line left a cold reader unsure which text it meant), 80 words at most, no URL
(LinkedIn attaches the Article), 3 hashtags at most, no em dash. The Article is new
writing, not a cut of the post (decision 4408): at most 5 sentences word for
word from the post, and no sub-head of the post's. `tests/linkedin.mjs` holds
the rest: a `# ` headline of 60 characters at most, a hook of 140 at most,
then a line of 40 at most saying "AI" and "edited", both in the first 160; a
sub-head at least every 300 words; 3 sentences a paragraph at most (a list
item counts alone); 1,000 to 2,500 words; a question last; absolute links
only; no em dash; and every number also in the post's title, description
or body. That check reads digits only ("ten" is not checked), skips link
addresses and reads 1,000 as 1000, so a new number fails and a wrong one the
post has does not.

An Article's reader knows nothing of the setup, and it tells a journey with
its pros and cons, not single deliveries (decisions 4424, 4425, blog#109).
So `articleProblems` also fails on more than 5 different numbers, on a date
(a day with its month in either order, an ordinal or "Sept" too, or an ISO
date; a month alone passes), and, like `shareProblems`, on an in-house word.
Those are `IN_HOUSE` in `tests/linkedin.mjs`: whole words, plurals too, in
any case except `Touches`; a hyphen joins words, so "co-worker" passes. Name
the role in plain words instead ("the lead agent"). Both checks skip a
link's address, as LinkedIn shows none. No rule sees what a reader cannot
follow, so before merge a fresh subagent gets only the Article and the share
text, pasted into its prompt, and lists every word or reference it cannot
follow; fix each and ask a new reader until one lists none.

The cover is a 1920 x 1080 PNG whose iTXt "Title" is the
headline: `node scripts/linkedin-cover.mjs <slug>` draws it again after a
headline change. It finds its files from its own path, so it runs from any
folder, but it needs `node_modules`: a worker runs it in the scratchpad copy
and copies the PNG back. The drawing itself is `drawCover(headline)` in
`scripts/linkedin-cover-draw.mjs`, which `tests/linkedin-cover.test.mjs`
calls. The command file has no run-as-script guard: one that compared
`process.argv[1]` with `import.meta.url` exited 0 without drawing when the
path held a symlink, so the test runs it through one (blog#145). LinkedIn's editor
reads no Markdown: the headline goes in the title field, and each `## ` line
is made a heading by hand.

**`strategy/STRATEGY.md`** (decision 1943, blog#50) holds the blog's goal,
readers, next three steps ("Now"), what it will not do, and how it is
measured. It is reviewed once a month and has no status line: the merge after
Stefan's yes is the approval. Keep it at 80 lines or fewer, with a `Source:`
note under each section. A "Now" step is work not yet done, never a decision
that "Open questions" already asks. A written, queued post is done, so it is
not a step (blog#162). When a post issue or a decision changes
the goal or the readers, change that file in the same PR.

**To schedule a post**, set `pubDatetime` to the future time and merge it as
normal. `deploy.yml` also rebuilds every day at **07:05 UTC** (blog#9), and the
post goes live at the first production build after its `pubDatetime`. The theme's
15-minute `scheduledPostMargin` counts too, so a post dated 07:00 UTC goes live at
that day's 07:05 run, and one dated 09:00 waits for the next push or the next
day's run.

Until then a production build leaves the post out completely: no page, no index,
tag or RSS entry. The OG image (`/posts/<slug>/index.png`) waits too, since
blog#66: its route keeps only the posts `postFilter` keeps. Before that it
filtered drafts but not dates, so a planned post's title showed at that `.png`
URL weeks early. `tests/og-image-date.spec.mjs` (in `npm run test:pages`) fails
when a post has an image but no page, or a page but no image. `npm run dev` shows a
future-dated post as normal (`import.meta.env.DEV ||` in `postFilter.ts`), so the
preview cannot tell you a date is wrong.

For the same reason `npm run test:pages` never opens a queued post: the build
it serves leaves the post out, so its contrast and CSP are first measured on
the morning it goes live. To check one before merge, give it a past
`pubDatetime`, `npm run build`, `npx playwright test`, then restore the date
(blog#92 did this for two posts).

A post tied to a dated event outside the weekly queue (the Kit's test, which
ends 16 Dec) is dated when it is written and goes live at its merge, after
Stefan's yes. It gets no `QUEUED` line and no Now step (blog#159).

GitHub can start a scheduled run late when Actions is busy, and it turns schedules
off in a public repo after 60 days with no repository activity. If a scheduled
post has not appeared, check the Actions tab for the 07:05 run first.

Organizing posts into subdirectories under `src/content/posts/` is fine (the
subdirectory name becomes part of the post URL) — just don't use a leading
underscore on any directory/file component you want in the actual output; the content
collection's glob (`**/[^_]*.{md,mdx}` in `content.config.ts`) only excludes the
**final filename**, not underscore-prefixed parent directories, so a stray demo file
inside an underscore-prefixed folder still gets built. This bit real bugs during
initial setup (`_releases/`, `_color-schemes/` — see "Removed from the AstroPaper
scaffold" below) — don't assume a `_`-prefixed directory alone keeps its contents out
of the build.

## Outbound links to other buildforge.cloud projects

`.claude/skills/blog-post/SKILL.md` keeps the canonical list of which fleet projects
are safe to link at directly (public, not behind Cloudflare Access) and at which
URL — check it there, don't re-derive it. **That list only gets consulted when
writing a post**, though, so the standing pages under `src/content/pages/`
(`about.md`, `colophon.md`) don't get swept by it and can quietly go stale when a
project migrates domains. That's exactly what issue #1 was: `about.md` still pointed
ps·db at `ps-db.buildforge.cloud` for two and a half weeks after it moved to
`https://ps-db.cloud` (2026-07-23). Nothing was broken for readers — the old host
still 301s — but a redirect only passes SEO signal once Google re-crawls the old
URL, which it hadn't done since the day before the move. When a fleet project
changes domain, grep this whole repo for the old hostname, not just the posts.

The product list is `tests/products.mjs` (blog#147). `PRODUCTS` holds each
product's link text and live address: the About test in `tests/posts.test.mjs`
fails when `about.md` loses one of those links or its address changes
(blog#79), and another test fails when the blog-post skill's identity block
does not link each one. `RETIRED` holds old names and hosts, and
`tests/posts.test.mjs` fails when a post, a page, a LinkedIn draft in
`docs/linkedin/` or `strategy/STRATEGY.md` uses one, in any case and across a
line wrap. It also holds "Buildforge Gulbrandsen": the studio is Buildforge
alone, never with the surname (blog#159). That includes a historical mention
("it was called ..."), so a post or an `_Update_` line that must name an old one needs an exception in that test
first. A renamed or moved product: its new line in `PRODUCTS`, its old name or
host in `RETIRED`, then the grep above.

The ISO app is ISO 27001 Buddy at `https://iso.buildforge.no` (Stefan's
decision 4458). `iso-pathfinder-buddy.lovable.app` still answers, with an older
copy titled "ISO 27001 Guide", so a link there reaches a stale page, not a
redirect. The repo and the ISO post's slug keep the name
`iso-pathfinder-buddy`.

Recall, a free game, is at `https://hysas.itch.io/recall`, and the blog's own
page for it is `/recall/` (blog#169). STRATEGY.md's Goal names it since
blog#170, but `tests/products.mjs` does not list it yet (blog#170's question
1). Its itch.io page has a "Support This Game" donate button, and itch.io
counts the page's own visitors, though the game sends nothing. So a post never
says "no payments", "nothing is collected" or "nothing is tracked":
`tests/posts.test.mjs` fails when a post that links Recall's itch.io page says
one, across a line wrap too.

## Comments (giscus)

Comments are [giscus](https://giscus.app) — a GitHub-Discussions-backed widget, no
server/DB of its own. Config lives in `src/utils/giscus.ts` (repo id, category id —
generated once via giscus.app against `buildforge-cloud/blog`'s "Announcements"
discussion category), embed/theme-sync logic in `src/components/Comments.astro`.

**Giscus requires the backing repo to be public** — visitors can't see or post
comments on a private repo's Discussions, it just silently shows nothing. That's the
entire reason this repo is public (a real decision made and confirmed with the user
2026-08-07, not an accident).

**The giscus GitHub App must be installed on the repo separately from any code
change** — visit https://github.com/apps/giscus → Install → buildforge-cloud org →
"Only select repositories" → `blog`. There's no API/CLI path for this (installing a
GitHub App is inherently a browser-consent action by the account owner) — it's a
one-time manual step, already flagged to the user, not something a future session
needs to redo unless the app is ever uninstalled. Until it's installed, every post
page shows "An error occurred: giscus is not installed on this repository" in the
comments slot — that's the expected, documented failure mode, not a code bug.

**Why the embed is vanilla JS, not the official `@giscus/react` component:**
AstroPaper's own dynamic-OG-image feature (`features.dynamicOgImage: true` in
`astro-paper.config.ts`, implemented in `src/pages/og.png.ts` and
`src/pages/posts/[...slug]/index.png.ts`) generates images via
[satori](https://github.com/vercel/satori) using its own JSX-like plain object
literals. Adding the `@astrojs/react` integration (needed for `@giscus/react`) sets
`tsconfig.json`'s `jsxImportSource` to `"react"` globally, which makes `astro check`
start type-checking those satori object trees against React's actual `ReactNode`
type and fail with two `ts(2345)` errors — unrelated files break just from adding
React anywhere in the project. Tried once (2026-08-07), reverted. **Don't re-add
`@astrojs/react`/`@giscus/react` without first either disabling
`features.dynamicOgImage` or finding a real fix for that type conflict** — it's not
a one-off fluke, it's structural to how this theme's OG image generation works.
Since blog#145, satori 0.63 paints and sizes boxes as a browser does, and 0.26
did not. The share images (`src/pages/og.png.ts`,
`src/pages/posts/[...slug]/index.png.ts`) and the LinkedIn cover keep their
look only with `position: relative` on the card (or its absolute shadow is
painted over it), `boxSizing: border-box` on both boxes, and a margin set on
each `<p>`. A satori bump can break them while the build stays green, so
the pixels are checked: `tests/og-image-render.spec.mjs` (in
`npm run test:pages`) and `tests/linkedin-cover.test.mjs` (in `npm test`).
A layout change made on purpose moves their constants (the card's top edge
at y 63 and y 108).
`Comments.astro` used to carry a live light/dark theme sync via giscus's own
`postMessage` API; that is gone as of 2026-09-10, because the site is paper-only
and giscus is pinned to its `light` theme (see "Design" below).
`Comments.astro` is a bundled module that mounts giscus on each
`astro:page-load` (blog#21). Its old `is:inline define:vars` script lost
`data-astro-rerun` to `define:vars`, so a post reached from another post by a
link had no comments.

## Design — the paper system

Adopted 2026-09-10. The blog wears the same design as
[buildforge.cloud](https://buildforge.cloud), the studio site that owns it: warm
paper (`#f5f2ea`), near-black ink (`#141a22`) for text and drawn structure, and
one ember accent (`#c2410c` for text and links, `#7c2d12` for link hover,
`#e8542a` for solid fills and rules). Type is Space Grotesk for headings, IBM Plex Sans for body copy, IBM Plex
Mono for the small uppercase labels (dates, nav items) — the `label-mono` utility
in `global.css`. The canonical version of these tokens lives in
`profile-homepage/assets/css/variables.css`; `src/styles/theme.css` is this
repo's copy of it, so change both together or they drift.

**There is no dark mode, deliberately** — the studio site made that call and the
blog follows it. That means several things are gone that AstroPaper ships by
default, and none of them should come back one at a time:

- `features.lightAndDarkMode` is `false`, which only hides the toggle button.
- `src/scripts/theme.ts` and the inline FOUC script in `Layout.astro` are
  deleted; nothing sets `data-theme` on `<html>` any more.
- `global.css` has no `@custom-variant dark`, so a `dark:` Tailwind prefix
  anywhere in this repo silently does nothing. Don't write one.
- Shiki runs in single-`theme` mode (`astro.config.ts`), so there are no
  `--shiki-light-*` / `--shiki-dark-*` CSS variables to read.
- `<meta name="theme-color">` is the literal paper hex, not filled at runtime.

The failure this ordering prevents is the one the studio site hit first: a
`color-scheme: light` declaration sitting next to a `prefers-color-scheme: dark`
token override, so the site claimed light and shipped dark to anyone whose OS was
in dark mode. If a dark variant is ever wanted, design it; do not let it fall out
of a token override.

The favicon and the header wordmark share the BuildForge hexagon mark
(`public/favicon.svg`, `src/assets/icons/IconBuildforge.svg`), copied from
`profile-homepage/favicon.svg`.

⚠️ **Issue #4's spec table disagrees with `profile-homepage`'s actual CSS in
three places, and the CSS is the one that was followed.** The issue is the
design brief; it was written before the site shipped and three of its figures
never matched what was built. Body ink is `#141a22` here, not the `#4a5766` the
table lists — `profile-homepage`'s `body` rule uses `--color-text-primary`,
which is `#141a22`, and `#4a5766` is its *tertiary* text. Label tracking is
`0.12em`, not `0.16em`, because `--letter-spacing-widest` is `0.12em` and the
studio nav uses it. And the 5px ember strip exists above the footer only; the
studio has no strip at the top of the page, despite the brief calling for one.
If a fourth divergence turns up, check `variables.css` before assuming the brief
is right.

**`npm run test:pages` measures contrast (blog#6).** Playwright walks every page
in the built sitemap, search with results, and the 404 page, at desktop and at
390 px. For each run of text it reads the computed colour and every background
and `opacity` above it, and asserts AA (4.5:1, or 3:1 for 24px text and 18.67px
bold). Build first: it serves `dist/` with `astro preview` on 4177.
`tests/contrast.mjs` does the arithmetic, and `npm test` checks it. The check
never fixes a failure: the failure goes in the spec's `known` list with its
ratio, and Stefan picks the fix. A record covers one colour pair on its own
pages, and fails the check once the failure is gone. The list is empty since
blog#15: its one record, the previous/next post titles at `text-accent/85`
(3.72:1), became deep ember `text-accent-strong` (8.38:1, and 4.60:1 under the
link's `hover:opacity-75`). Two things pass by rule: a disabled control (WCAG
sets no floor; the post list's Prev/Next measure 3.27:1), and `::selection`,
white on ember-fill, pinned at 3.66:1 as the one named exception because the
studio site's own `::selection` is the same. Ember `#c2410c` clears AA by only
0.13: a lighten to `#c5440f` (4.46:1) fails every ember link. Hover is not
measured; Tailwind 4 puts `hover:` inside `@media (hover: hover)`, so a phone
never shows it. Shiki's `min-light` has three colours under AA that no post uses
yet (comments 1.75:1, parameters 2.14:1, warn tokens 2.58:1): the first post
with a code comment will fail the check.

## Analytics

None, by Stefan's choice (blog#17, 2026-09-29). buildforge.cloud dropped its
analytics on 2026-09-11 so it needs no cookie banner, and the blog matches it.
Search Console still gives the search numbers. Do not add a tracker back
without asking him.

The snippet the blog carried from 2026-08-07 never ran. It was a `{...}`
expression inside `<script is:inline>`, and Astro prints an expression there as
text, so the browser met a string. Code in an inline script goes in as the
script's plain text, never as `{}`.

`tests/analytics.spec.mjs` runs in `npm run test:pages` and fails when a built
page's scripts, `src` URLs or `<link>` tags, or any built `.js` file, name a
tracker. Prose and JSON-LD are not checked, so a post may name one.
`tests/analytics.mjs` holds the rule; `tests/analytics.test.mjs` (in
`npm test`) checks it, and fails if `nginx.conf` names a tracker's host. The
evidence is in `docs/ENGINEERING_LOG.md`.

Since blog#158 the spec also opens every sitemap page, the 404 page and search
with results, scrolls each to the end, and fails on a request to any host but
the page's own (host and port, so a subdomain counts as another host; `data:`
and `blob:` ask none). `allowedHosts` in `tests/analytics.mjs` is the allow
list, each with a why; its one entry is `giscus.app`. A new third-party host
(a font CDN, an embed) needs an entry first, or every page that loads it
fails. The spec aborts every request to another host, allowed ones too, so no
beacon fires and what giscus's iframe loads is not checked. A fixture test
adds a `<script>` from `stats.example` to the built home page and fails if the
check misses it.

## Deployment

Multi-stage Docker build (`node:22-alpine` → `nginx:alpine`, see `Dockerfile`).
`docker-compose.yml` joins the `web` external network, Traefik labels for
`blog.buildforge.cloud` (`mytlschallenge` cert resolver), host port `8082` — a
plain public Traefik domain, **not** routed through the Cloudflare Tunnel (unlike
`budget`/`luna`, which sit behind Cloudflare Access — see the global CLAUDE.md's
"dev-proxy path standard" section for that distinction). DNS is already covered by
an existing `*.buildforge.cloud` wildcard record, confirmed live 2026-08-07 — no
per-subdomain DNS step was needed.

⚠️ **No `location` in `nginx.conf` may call `add_header`.** nginx drops a
level's `add_header` lines in any block that sets one of its own, so until
blog#21 no page got the CSP, the Referrer-Policy or HSTS. Now two `map`s pick
`Cache-Control` and `Pragma` by path, and only the `server` level sends
headers. A new cache rule is a map line (plus an `expires` in its location).
`npm test` fails on a block that drops a header
(`tests/check_nginx_headers.py`, a pinned shared part).

⚠️ **The CSP runs no inline script.** Write a page script as a bundled
`<script>` that does its work on `astro:page-load` (a module runs once per
visit), never `is:inline` or `define:vars`. JSON-LD is data and is fine.
`astro.config.ts` stops Astro from inlining a small bundled script.
`npm run test:pages` opens every page under `nginx.conf`'s CSP and fails on
any violation. Run `NGINX_RIG=1 npm run test:pages` after a change to
`nginx.conf` or the CSP: only then does a real nginx send the headers and
giscus load (CI blocks giscus.app). Evidence in `docs/ENGINEERING_LOG.md`
(blog#21).

`.github/workflows/deploy.yml` (self-hosted runner, Pattern A) redeploys on every
push to `main`, and on a daily `schedule` at 07:05 UTC so scheduled posts publish
(see "Writing a post"). `.github/workflows/ci.yml` (from the AstroPaper scaffold, adapted
pnpm→npm) runs lint/test/format/build on PRs, deliberately on GitHub-hosted
`ubuntu-latest` rather than `self-hosted` — see the "public repo" runner-policy note
at the top of this file for why that distinction matters here specifically.

⚠️ **The build's output depends on the clock, and Docker's layer cache cannot see
the clock.** The scheduled run builds the same commit as the day before, so
`RUN npm run build` could come back from cache with yesterday's site. The
Dockerfile's `ARG BUILD_ID` sits just above that step, and `deploy.yml` passes
`--build-arg BUILD_ID=${{ github.run_id }}-${{ github.run_attempt }}` to
`docker compose build`, so the step re-runs every time. Both parts are needed: a
re-run keeps its `run_id`, and only `run_attempt` changes, so a failed 07:05 run
re-run at 09:00 would otherwise get the 07:05 build back. That is why the deploy is two steps (`build`, then `up -d`
without `--build`): `up --build` would build again without the arg. Before blog#9
nothing needed this, because every deploy was a push with new content, and new
content already changes the `COPY . .` layer.

The fonts come from the repo, not Google Fonts (blog#64). A failed Google
fetch stopped the deploy twice (2026-10-08, 2026-10-26). `fonts.config.mjs`
lists the three families with Astro's local provider. The files are in
`src/assets/fonts/`, a `.woff` and a `.ttf` per face (satori reads the
`.ttf` for the OG images), with each family's OFL licence; they are the bytes
Google served before. `ci.yml` points fonts.google.com, fonts.googleapis.com
and fonts.gstatic.com at 0.0.0.0 before the build and checks with `getent`
that the block took, so a build that fetches a font fails the PR
(`tests/workflows.test.mjs` pins the step). `tests/fonts.test.mjs` pins the
faces in Google's order, since Astro sizes the fallback font from the first
face. A new font: its files in `src/assets/fonts/`, a family in
`fonts.config.mjs`, a line in `tests/fonts.test.mjs`, and a `--defined` line
in `tests/css-tokens.test.mjs`.

`npm test` (every `tests/*.test.mjs`, Node's built-in runner; the workflow
checks in `tests/workflows.test.mjs` read the YAML with the `yaml` package)
pins what the workflows must keep doing: the 07:05 UTC cron, the
per-run `BUILD_ID`, deploy on push to `main`, no `cancel-in-progress` on the
production deploy, no workflow where a `pull_request` can start a
`self-hosted` job, a `timeout-minutes` on every job that runs steps, a 20 to
30 minute bound on the deploy job, one concurrency group that queues,
`ci.yml` running `npm run test:pages` after `npm run build`, and `--pull` on
every `docker compose build` in `deploy.yml` (blog#111): without it the build
starts from the runner's cached `nginx:alpine` and `node:22-alpine`, and a
base-image security fix never goes live. A
workflow only runs on GitHub, so without this a cron typo stays silent until
the morning a post fails to appear.

**Dependabot (blog#116, Stefan's card 4454).** `.github/dependabot.yml` has
three ecosystems (npm, the Dockerfile's base images, the Actions), each
`monthly`, with a 7-day cooldown and two groups named the same everywhere
(blog#135, Stefan 4807): `minor-and-patch` and `majors`. So an ecosystem
opens two version PRs a month at most, and a major never rides in the routine
one. A group's branch is `dependabot/<ecosystem>/<group>-<hash>`. Security
fixes come at once, one PR each and ungrouped (no group sets `applies-to`),
from the repo settings rather than the file, but an `ignore` holds them back
too. Two
ignores exist. TypeScript 7 and later is one (blog#145): TS 7 dropped the
classic JS API that `@astrojs/check`, `@typescript-eslint/parser` and
`@volar/*` still need, so in the majors group it would turn the whole PR
red at `npm install`. The test reads every locked `typescript` peer range
(its small range reader throws on a form it cannot read) and fails once
none refuses 7.0.2: then the ignore goes. The other is node 23 and 25, odd
majors that never reach LTS. The old astro ignore is gone, and the test
fails if it comes back while mdx is on 8. From 27 on Node ships one LTS major a year, so nothing after
25 is held. `tests/dependabot.test.mjs` fails on a missing or extra
ecosystem, an entry not `monthly` or without both groups or its cooldown, a
group of another name or with `applies-to: security-updates`, an astro
ignore while mdx is on 8, node 23 or 25 offered or 27 and later held, and
any job on an org runner (`self-hosted`, `home`, `home-light`, or a `uses:`
job that passes or calls one) that a `dependabot/` branch could start. A
compose file that runs an `image:` needs a `docker-compose` entry, and a
database image there needs a major ignore.

**Shared parts (blog#19).** `scripts/shared_checks.py`,
`tests/check_nginx_headers.py`, `tests/css_tokens.py`, `tests/nginx_rig.py`
and `tools/psi.py` are buildforge-starter releases, pinned byte for byte in
`scripts/shared-checks.lock`. Do not edit one here: `npm test` runs the pin
tool and fails on a hand edit. Take a fix with
`python3 scripts/shared_checks.py update <name> <version>`.
`tests/shared-checks.test.mjs` also fails when a pin falls below its
`FLOORS` entry (blog#87; shared_checks 1.16.4 since blog#173, nginx_rig
1.2.1 since blog#153). Raise the floor
in the PR that takes a release the repo must keep. blog pins no
`check_secrets`, `secret_rules`, `secrets`, `pre-commit`, `test_secrets`,
`runner_hygiene` or `compose_guard`, so the steps a shared_checks release
lists after `update` do not apply here (none of 1.14.0 to 1.16.4's do;
1.16.1's `compose_guard` re-pin among them). That
includes `fetch_first`: since shared_checks 1.8.0 the pin check loads it
only when the lock pins `check_secrets` 2.0.0 or later.
`tests/css-tokens.test.mjs` checks each `var()` in `src/styles/*.css` and,
in `src/**/*.astro`, in `<style>` blocks, `style="..."` attributes and
`class` values, a Tailwind `-(--name)` class among them (css_tokens 1.1.0,
blog#23). It reads no `<script>` and no front matter, so a token used only
there is not checked (BackToTopButton's `var(--accent)` is one). Astro sets
the font tokens from `fonts.config.mjs`, so the test names them with
`--defined`, and a new font needs a line there too. `tests/test_nginx.py`
serves the real `nginx.conf` on a real nginx with the part's `serve_dir()`,
only with `NGINX_RIG=1` (never in CI): run it after any `nginx.conf` change.
`NGINX_RIG=1 npm run test:pages` serves `dist/` the same way, with the
part's `serve-dir` as Playwright's server; there is no serve script of this
repo's own. Both move `nginx.conf`'s one port-only `listen <port>;` to the
test port (nginx_rig 1.2.0), and stop before nginx starts when it has none
or two: a second port-only listen, such as `listen 443;`, stops both runs
(`listen [::]:80;` does not count). Since nginx_rig 1.2.1 the rig finds
that line as nginx reads it, so a `listen` in a comment (`# was: listen
443;`), in a quoted string or in `fastcgi_listen` does not count
(buildforge-starter#480). The rig's nginx comes from the machine's own apt: 1.26.3 on this
host (Debian 13, measured 2026-11-07), and it may not match what another
machine's apt offers. A newer directive (such as `add_header_inherit`, 1.29.3)
fails `nginx -t` there even where the image's nginx takes it. A rig run on a
filled `~/.cache/nginx_rig` does not exercise the part's fetch: to test a
fetch, run it with an empty cache (blog#77).

`ci.yml` installs Chromium after the build and then runs the contrast check
(see "Design"), on `ubuntu-latest`, so a pull request starts it. That raised
its job bound from 3 to 8 minutes. It gets the browser without apt-get
(blog#85): it restores `~/.cache/ms-playwright`, keyed on the runner image and
the `@playwright/test` version in `package-lock.json`. The image comes from
`$ImageOS` read in a step, because `${{ env.ImageOS }}` is always empty. On a
miss, `npx playwright install chromium` downloads only the browser, and
`scripts/browser-libs.mjs` runs `ldd` on it. `playwright install-deps`
(apt-get) runs only when a library is missing. Each of these steps is bounded
at 3 minutes, and a restore that stalls falls through to the download. The
cache is saved after `npm run test:pages`. `ci.yml` also runs on a push to
`main`, so every pull request can read the saved cache.

The deploy job's `timeout-minutes: 30` (blog#3) replaces GitHub's 6-hour
default, because this runner deploys every repo in the org. It detects a hang;
it is not a budget. Over 23 runs to 2026-09-28 the job took 51s at the median
and 102s at most. The 867s "tail" in blog#3 was 829s of queue wait on the
shared runner, and `timeout-minutes` does not count queue wait, so size a bound
from the job's `started_at` to `completed_at`, never from the run's. Checkout
(5) and build (20) have their own bounds, so a hang fails before the container
is touched, and 5 minutes of the job's bound are always left for `up` and the
health check. Raise the build bound and the job bound together: `npm test`
fails if less than 5 minutes are left. The workflow runs in one `concurrency`
group, `production-deploy`, with `cancel-in-progress: false` written out
(blog#2): a new run waits and never cancels a deploy in progress. A new
*waiting* run still replaces an older waiting one, and a re-run counts as new
but builds its own old commit. So re-run only the newest Deploy run: a re-run
of an old one can cancel a newer waiting run and roll the site back until the
next push or 07:05 run.

Dev server pinned to port **5177** with the `/absproxy/5177/` convention (see
`astro.config.ts` — Astro's own `defineConfig` doesn't take a Vite-style
`(command) => config` callback, so dev-vs-build is detected via
`process.argv.slice(2).includes("dev")`, not `NODE_ENV`).

## Removed from the AstroPaper scaffold

Stripped during initial setup (2026-08-07) since none of it applies to a personal
blog: all theme demo/changelog posts (`adding-new-post.mdx`,
`how-to-configure-astropaper-theme.mdx`, `_releases/`, `_color-schemes/`, etc.),
unused branding images (`AstroPaper-v*.png`, `astropaper-og.jpg`,
`forrest-gump-quote.png`, the lighthouse-score SVG), the theme's own OSS-project
GitHub scaffolding (`FUNDING.yml`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`,
`PULL_REQUEST_TEMPLATE.md`, `ISSUE_TEMPLATE/`), its pnpm-based `Dockerfile`/
`compose.yaml` (replaced with the buildforge.cloud npm-based Pattern A convention),
and `pnpm-lock.yaml`/`pnpm-workspace.yaml` (this project standardizes on npm, per
the org-wide convention — `package-lock.json` is the real lockfile). The `LICENSE`
file (MIT, attributed to AstroPaper's author) was **kept as-is** — required by the
theme's license terms since its code is still the base this site runs on.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

**Building from a worktree** (how a dispatched worker runs): a fresh worktree
has no `node_modules`, and a symlink to the main checkout's copy is enough for
`npm run build`, `lint` and `format:check`, with no install. Two catches, both
hit on blog#8 (2026-09-25). `.gitignore`'s `node_modules/` matches only a
directory, so the link shows as untracked: stage files by name, and delete the
link before the worktree is cleaned up. And `astro dev --port N` from a
worktree still serves under `/absproxy/5177/`, because the config's `base`
wins over `--base`; fetch it at `http://localhost:N/absproxy/5177/...`.

A dispatched worker may not do that: its brief forbids a link to anything
outside the worktree, because removing one asks for a permission (blog#104).
It `rsync`s the worktree, without `.git`, into its scratchpad, links the main
checkout's `node_modules` in that copy, and runs there. For a build, set
`cacheDir` and `vite.cacheDir` in the copy's `astro.config.ts` first, or
Astro writes its cache (`./node_modules/.astro`) through the link into the
main checkout. A queued post can take its past date in the copy alone. Run
prettier there as `./node_modules/.bin/prettier --write <files>`: with
`npx --no prettier --write`, npm takes `--write` as its own option, and
prettier prints the files instead of writing them (blog#107).

When an AI agent runs it, Astro 7 starts `astro dev` and `astro preview` as a
detached background server by itself (it detects the agent). A Playwright
`webServer` then fails with "exited early", and the detached copy keeps the
port. `playwright.config.mjs` sets `ASTRO_PREVIEW_BACKGROUND=1` for its server,
which keeps it in the foreground. A worktree needs its own `npm install` when
the main checkout's `node_modules` lacks a package the branch uses (such as
`@playwright/test` before the main checkout is reinstalled). `npm ci` refuses
this lockfile, which lacks two `@emnapi/*` entries under npm 10 and 11: run
`npm install` as CI does, then `git restore package-lock.json`. If
`npm run test:pages` then says Chromium's executable does not exist, run
`PLAYWRIGHT_SKIP_BROWSER_GC=1 playwright install --only-shell chromium`.
Without the flag Playwright deletes every other cached browser version as
"unused", and the host's other projects download theirs again (blog#28 lost
`chromium-1248` that way; blog#35 kept it).

**astro and `@astrojs/mdx` move together.** astro 7.2.10 and later need
`@astrojs/markdown-remark` ^7.3, which no `@astrojs/mdx` 7.x allows, so astro
sat pinned at 7.2.9 (blog#83) until blog#145 moved mdx to 8 and astro to
`^7.4.13`. `tests/packages.test.mjs` (in `npm test`) binds the pin again only
if mdx goes back to 7. Never use `--force`. The same test fails when the
lockfile holds a copy of a package, nested copies included, in a range a
known advisory names; its list holds astro at 7.4.7, satori at 0.33.5 and
fflate at 0.7.5. When a new critical or high alert is fixed, add its
package, the start of its range and the fixed version there. satori 0.63
pins fflate 0.7.3 (GHSA-px8p-9vwx-vf98), so `package.json` has the repo's
first `overrides` entry, satori's fflate at 0.7.5. A test fails once satori
asks for anything but a vulnerable exact fflate: then the override goes.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/) — **see "Comments (giscus)" above before adding `@astrojs/react`; it's not neutral in this project.**
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
