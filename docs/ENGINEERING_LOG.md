# Engineering log

What changed in this repo and why, newest first. `CLAUDE.md` holds the rules
that stand; this file holds the evidence behind them.

## 2026-11-07 — blog#79: About names Vedlikeholdsloggen, and the note from blog#77

**What.** `about.md` lists Vedlikeholdsloggen with the other products.
`tests/posts.test.mjs` now pins the link to each product STRATEGY.md's Goal
names. Before the page edit it failed with `about.md: no link to
Vedlikeholdsloggen`. Breaking each of the other three links in turn failed the
same test, naming that product. `changes.d/77.md` is folded into `CLAUDE.md`.

**Still stale, outside this issue's scope.** `README.md:43` and the docstring at
`tests/test_nginx.py:7` still say Ubuntu's nginx 1.24.

## 2026-11-07 — blog#77: nginx_rig 1.1.1

**What.** `python3 scripts/shared_checks.py update nginx_rig 1.1.1`: the part
and its pin, nothing else of the rig. The release's README section at tag
`nginx_rig-v1.1.1` names no step beyond `update`.

**Why it matters here.** apt's candidate on this host, `1.26.3-3+deb13u9`, has
left upstream: its `nginx` package answers 404. Run on an empty cache
(2026-11-07), 1.1.0 stops with `CalledProcessError` (`apt-get download`, exit
100), and leaves only `nginx-common_1.26.3-3+deb13u9_all.deb` behind. 1.1.1
says `apt's candidate would not download, trying nginx 1.26.3-3+deb13u7`, then
fetches both packages at that version. `tests/test_nginx.py` passes on that
binary, under a throwaway `HOME`, so the real `nginx.conf` was served by it.

**A filled cache hides this.** `~/.cache/nginx_rig` already holds a `root`, so
every rig run returns from `fetch()` before the changed code. It also holds that
same stray `nginx-common` file, which the next real fetch deletes. So the runs
below show the bump broke nothing, and only the empty-cache run shows the fix.

**Measured, before and after the bump, on the same worktree:** 52 node tests, 8
`test_nginx` tests with `NGINX_RIG=1`, and 158 pages with `NGINX_RIG=1`. All
passed, none skipped, and the test names match. The pin tool refuses the 1.1.0
file under the 1.1.1 lock. No rig process was left.

**A stale fact, not fixed in this PR.** `CLAUDE.md` says the rig's nginx is 1.24.
It is 1.26.3 here. `changes.d/77.md` carries the correction.

## 2026-10-31 — blog#75: a post on Google's 26 Oct drop of ps·db

**What.** One post, 19 January at 07:00 UTC, a week after the 12 Jan post:
`google-stopped-showing-our-site-in-a-day.md`. Its facts come from ps-db#655's
write-up, `docs/search-drop-2026-10-26.md` (PR #656), and fix 1, ps-db#657
(PR #658). The spine: I blamed the 17:17 deploy (#598), but pages Google
last crawled on 11 and 16 Oct fell in the same hour, so Google had judged the
whole site. And the likeliest things it counted were built on purpose,
among them the retitling that the 14 Oct post called a win. The write-up's
seven causes keep their "how sure" words. The four checks sit beside the
suspects they settle, not in the write-up's order.

**Voice check** (the issue's first step). Read the last three posts (29 Dec,
5 Jan, 12 Jan) and the 1.2 post (blog#40). Lines that read as marketing or
filler, quoted and left as they are: "It needs no API key and no account,
and it sends nothing anywhere." (29 Dec, store-listing register); "Moving the
code turned out to be the part that was easiest to prove." (5 Jan, restates
its heading); "A comparison that can't fail proves nothing." and "A test can
stay green because it is right, or because it is reading a file the code
just left." (5 Jan, composed lines); "This post is what I knew that day, and
the plan that came out of it." and "17 is a small number, and it still said
something clear once it was split." (12 Jan, throat-clearing and summing
up). The new post has none of those shapes.

Departures, all from the sources or the repo's rules. The issue's Touches
named the post and this log. The repo's rules add `tests/posts.test.mjs`
(the post in `QUEUED` and in the product-first test) and STRATEGY.md:
still 80 lines, with Now 3 holding the three January posts, Now 4 both
"add the reading" steps, and the first Users line widened to "or back in it
(blog#28, #75)". "Down 99%" in the title is #655's own "about 99%". No
internal detail: no ps-db issue numbers, paths, run ids, property names or
people but the author, and vendors only as "the firewall in front of the
site" and "ps·db's own analytics". ps·db's real game titles carry an em dash,
so the post says the title "ended in" its last words. Nothing records the
four checks' results (ps-db, its log, #655, #484), so the post says the
write-up has none and claims neither way. Each Google quote was matched
against its live page, and every link answered 200, on 31 Oct.

**Checks.** Red first: `no post with slug
google-stopped-showing-our-site-in-a-day in src/content/posts/` and `Now
does not name blog#75`. Plants in a scratch copy: 18 Jan and 09:00 dates
failed the date test; `draft: true` and `featured: true` the published
test; a link before ps·db's the product-first test; an em dash its test.
Now without blog#75 passed, since the Now test read the whole section and
its `Source:` note names blog#75 too. The test now reads Now's steps only,
and the same plant fails it. With the post dated 30 Oct, `npm run build`
made its page and OG image, and `npm run test:pages` passed 152 (2 giscus
tests skipped), the new post among them at desktop and 390 px. With the
real date the build leaves out both.

**Review fixes** (`code-review medium`, 10 findings). The post linked the
14 Oct post beside a figure (15 to 116 impressions) that post never gave;
it now quotes that post's own figure (position 40.1 to 16.2) and gives the
other to the 14 Oct check. The title said "overnight" for a fall inside one
hour; it says "in one hour", at 77 characters, and the description is 157.
"8 in the 5 days after" read against the post's 4-day windows; the line now
gives no window. The Now test's cut at `Source:` let a note renamed
`Sources:` or an intro line name the issue: plants of both passed. It now
reads only numbered steps and their indented continuation lines; both
plants fail it, a step wrapped onto a second line passes, and deleting the
continuation clause fails that case. The memory fragment described the leak
filter's private list in this public repo, so it is gone. Not changed: the
14 Oct post gets no update line yet, since the retitling is a suspect, not
a proven cause, and the link would point at a post not live until 19 Jan
(a follow-up on 19 Jan decides it). Metro 2039 is a real ps·db page.

## 2026-10-31 — blog#72, #73: two January posts

**What.** Two posts, a week apart after the 29 Dec post, at 07:00 UTC:

- `split-a-large-file-in-five-safe-steps.md`, 5 January: ps-db#634 to #642
  (PRs #635 to #643) took `routers/games.py` from 3,265 to 682 lines in
  five steps, then #647 to #650 (PRs #651 to #654) four more files. The
  spine is the guards that read a file by name and went blind after a move
  (PR #635, #643, #653), not the moves, which were byte-identical each time.
- `17-downloads-a-plan-before-more-code.md`, 12 January: vedlikeholdsloggen
  #261 and its `docs/brukere.md` (PR #262). 17 first-time downloads against
  300+, the 1 Oct funnel, the unread channels, the three steps.

Departures, both from the sources. blog#72's file name said "an 800-line
file", but the file was 3,265 lines and 800 is the limit, so the slug is
`split-a-large-file-in-five-safe-steps`. And three of blog#73's draft
headers mapped onto `brukere.md`'s own sections, the report tell the skill
names, so they were renamed as moments. The "code kept coming" wrong turn
comes from the 1.2 post's own dates (Hjemmet merged 3 and 5 Oct, after the
1 Oct funnel reading). blog#73's post was written before the 1 Dec reading,
and says so; Now 4 asks to add that reading before 12 Jan. STRATEGY.md's
Now went from six numbered items to an intro line and four items (three
December posts to an item), to fit both posts and blog#73's reader (indie
app makers) within 80 lines: the file is at 80 now, with no margin. `changes.d/68.md` is folded into
CLAUDE.md, with the list renamed `QUEUED`.

**Checks.** `tests/posts.test.mjs`: `DECEMBER` became `QUEUED` with both
posts, plus a test that each pin is 7 days or more after the one before.
Red first: `no post with slug split-a-large-file-in-five-safe-steps` and
`Now does not name blog#72`. The gap test passed at once, so it was broken
on purpose in a scratch copy: 12 Jan pinned as 13 Jan failed it (and the
date test). A post dated 6 Jan, a store link before the product's, and
`draft: true` each failed only their own test. A production build leaves
both posts out (future dates); a scratch build with past dates rendered
both, with their OG images.

**Review fixes** (`code-review medium`, 9 findings, all fixed). The gap
test was first written as exactly 7 days; a skipped week would then fail
it, while STRATEGY.md only says one a week at most, so it is now 7 or
more (a declared loosening: the exact date pins still hold). Plants: a
6-day gap fails it, a 14-day gap passes it. The Now test read a hand list
of issues; it now takes each issue from `QUEUED`, so it checks blog#60
too: Now without blog#60 fails it, and the old list would have passed.
The 12 Jan post said "No answer yet" and "is on 1 December" for dates that
are past by 12 Jan; it now says what was known on 31 October. Its title
said "No downloads" over 17; it says "Almost no downloads". Its decision
rule named impressions and judged shares; it now reads the shares first,
then the impressions count. The 5 Jan post said each step was "approved on
the first review" beside the gaps its reviews found; it now says the
workers' own reviews found them, and the executive approved each on its
first look.

## 2026-10-31 — blog#68, #69, #70: three December posts, and a posts test

**What.** Three posts, one a week after the 8 Dec post, each dated 07:00
UTC so the 07:05 run publishes it (blog#9):

- `passing-tests-skipped-most-of-the-file.md`, 15 December: ps·db's text
  tests stripped `/* */` before `//`, so the `/*` in a `//` comment on
  App.tsx line 122 hid lines 122 to 1206 (1,085 of 1,423) from 5 test files.
- `coding-agents-weekly-usage-limit.md`, 22 December: the 7-day usage
  limit, the idle morning of 26 Oct, and the override that ends at the
  reset, set only on Stefan's yes. It merged 17 minutes after that reset.
- `search-youtube-comments-desktop.md`, 29 December: Comment Finder 1.9.1.
  Desktop search stopped at about 60 because the extension asked a hidden
  panel's comment list for more; also 1.9.0's next and previous buttons.

Two departures from the issues, both from the sources. blog#68 named the
file `passing-tests-read-half-the-file`, but the tests read 338 of 1,423
lines, about a quarter, so the slug says "skipped most of the file". And it
said 4 tests; ps-db#624 and #626 changed 5 test files (2 sharing one
reader, then 3 more). The private repos are named in this log only, never
in a post. `strategy/STRATEGY.md` Now names the three dates; its old note on
the steps done before blog#58 went, to stay at 80 lines. The blog-post
skill lists Comment Finder as safe to link, and no longer says a planned
post's OG image is built early (blog#66). `changes.d/66.md` is folded into
CLAUDE.md.

**Checks.** `tests/posts.test.mjs` (in `npm test`) replaces the scratch
checkers of blog#46 and #58: the December dates, `draft` and `featured`
false, the product as each product post's first link, no em dash in any
post or page, no link to a buildforge-cloud repo but `blog`, and Now naming
blog#68 to #70 within 80 lines. Red first: `no post with slug
passing-tests-skipped-most-of-the-file` and `Now does not name blog#68`.
The three that passed at once were broken on purpose, one at a time, and
each mutant failed only its own test: an em dash in a post and in a page, a
link to a private repo, an 81st line, a date an hour late, `draft: true`,
another link before the product's, and `blog#690` for `blog#69`.

**Review fixes** (`code-review medium`). The test now reads what the
content collections build: subfolders too, never a file whose own name
starts with `_`, and CRLF front matter. The repo check ignores case and
covers the `Hysas` owner. The first link skips images, and the product is
matched by host, not by prefix. Each fix has a scenario run on the old test
and the new: an em dash in `2027/x.md` (old: passed), a `_notes.md` with no
front matter and a CRLF post (old: 5 tests failed), links to `Hysas/ps-db`
and `Buildforge-Cloud/ps-db` (old: passed), an image before the product
link (old: failed), `ps-db.cloud.example.com` (old: passed). All seven are
right on the new test. The 22 Dec description said work stops at 90%; it
now says merges and Low work stop, and "morning", as the body does.

## 2026-10-26 — blog#66: a planned post's share image waits for its date

**Why.** `/posts/ai-written-tests-mutation-testing/index.png` answered 200
on the live site and showed the title of the post planned for 24 Nov.
`getStaticPaths()` in `src/pages/posts/[...slug]/index.png.ts` kept every
post with `!data.draft && !data.ogImage`, and did not look at the date.

**What.** The route now keeps `postFilter(post) && !post.data.ogImage`, the
same filter the post pages, lists and RSS use. `postFilter` already drops
drafts. In `npm run dev` it shows every post, so the images still show
there.

**Checks.** `tests/og-image-date.spec.mjs` reads `dist/`: each non-draft
post without an `ogImage` must have an `index.png` if and only if it has an
`index.html`. It reads `dist/` and not the clock, so the build's own time
decides. Before the fix it failed with `ai-written-tests-mutation-testing:
its page is not built yet, but its share image is`. After it, the build
made 10 post images for the 10 post pages, and the 7 planned posts (27 Oct
to 8 Dec) had none. With one live post's `index.png` deleted from `dist/`,
it failed with `starting-this-blog: its page is built, but its share image
is not`. It reads only the top folder of `src/content/posts/`, so another
test fails if a subfolder appears there (seen red with an empty one).

## 2026-10-26 — blog#64: the fonts come from the repo

**Why.** `astro.config.ts` loaded its three fonts with
`fontProviders.google()`, so every build fetched them. On 2026-10-08 and on
2026-10-26 (run 40345255516, after blog#63) that fetch failed with `fetch
failed` in `CachedFontFetcher.fetch`, the deploy stopped, and the merged
change waited for the next 07:05 UTC build.

**What.** The font list moved to `fonts.config.mjs`, so a test can import
it, and every family uses `fontProviders.local()`. The 28 files in
`src/assets/fonts/` (14 faces, a `.woff` and a `.ttf` each) are the files
the live site served from Google that day, read from its `@font-face`
rules. Each family's OFL licence is beside them. IBM Plex Sans lists its
italics first, as Google did: Astro sizes the fallback font from the first
face, and with normal first the fallback's `size-adjust` changed from
99.5961% to 101.1663%.

**Checks.** Astro's Google provider asks a third host first:
`fonts.google.com/metadata/fonts`. With no network at all (`unshare -rn`),
the old config failed with `getaddrinfo EAI_AGAIN fonts.google.com`, then
`Cannot find the font path` at `/og.png`. The new one built with no network
(loopback only: the OG route fetches its font from Astro's own local
server). Against the old build, every `@font-face` and `:root` rule on `/`
and on a post is the same once the hashes are taken out, every font file has
the same bytes, the OG images have the same bytes, and the screenshots in
`docs/plan/mockup/blog-64/` are the same bytes. `ci.yml` now points the
three hosts at 0.0.0.0 before `npm run build`.
`tests/fonts.test.mjs` failed first with `Space Grotesk uses the "google"
provider; want "local"`; the CI pin failed first on the missing step.
Mutations each failed one test: a wrong file name, a dropped weight, one
family back on Google, a host left out of the step, `/tmp/hosts` for
`/etc/hosts`, the step removed.

**Review fixes.** A text pin cannot tell a working hosts line from a
commented one, so the step now runs `getent ahosts` on each host and fails
on any address but 0.0.0.0. Run with `bash -e` under a fake `/etc/hosts`
(`unshare -rm`), the step passed as written and failed with the line
commented out. The IPv4 line alone is enough: with it, `getent ahosts`
gave no IPv6 address and Node's `fetch` got `ECONNREFUSED` on all three
hosts. The face test no longer sorts, so it pins Plex Sans's italic-first
order; a new test pins a `.woff` then a `.ttf` per face.
`.prettierignore` lists `fonts.config.mjs`, so `format:check` reads it. A
typo in the font config is still caught without types: Astro validates its
config on load (`! Unrecognized key: "cssVarible"`).

## 2026-10-26 — blog#62: the front page opens on the newest post

**What.** `hello-world.md` ("Starting this blog", 7 Aug) had
`featured: true`, so the front page's Featured slot put it above every newer
post. It is now `featured: false`, like every other post. No post is
featured, so `index.astro` drops the Featured section by itself, and Recent
Posts comes first, newest on top. The post's page, slug and text are
unchanged, and it is still in `/posts/` and `/archives/`.

This was the smaller of the two fixes the issue named. The other, putting
the newest post in the Featured slot, would change `index.astro` and keep a
section heading that says nothing a list sorted by date does not say.

**Checks.** `tests/front-page.spec.mjs` (in `npm run test:pages`) compares
the first post link on `/` with the first on `/posts/`, which is newest
first. Red before the fix: `Received: "/posts/starting-this-blog/"`,
expected the Vedlikeholdsloggen 1.2 post. Its second test, that
`/archives/` still links the old post, passed at once, so it was broken on
purpose: with the post set to `draft: true` it failed (`Expected: 1,
Received: 0`). Screenshots at 390 px: `docs/plan/mockup/blog-62/`.

## 2026-10-24 — blog#58, #59, #60: three scheduled posts, and who picks topics

**What.** Three posts, one a week, each dated 07:00 UTC so the 07:05 run
publishes it (blog#9):

- `ai-written-tests-mutation-testing.md`, 24 November: ps·db's first
  mutation run (a false 100 of 100, then 2,080 survivors), and the tests
  for the three functions that cut survivors to 1, 0 and 34.
- `keep-visitor-input-out-of-logs-and-sentry.md`, 1 December: the rule
  that a visitor's search stays private, made in four layers (the 422
  answer, uvicorn's access log, nginx's access log, Sentry's events).
- `copied-text-rebuilt-in-our-own-words.md`, 8 December: Vedlikeholdsloggen
  texts too close to a source, the word and model checks that measured it,
  and the rewrite.

Facts come from the apps' and the starter's private PRs, issues and review
threads, and ps·db's own log; the posts name none of them. The third post
names no source and quotes no source text: it says only "a Norwegian
source". Its real-name list lives in the scratch checker, not in this repo.
`strategy/STRATEGY.md`: open question 3 is answered in Measure (the
executive proposes 3 topics a month, Stefan says yes to each, decision
2124), and Now names the three go-live dates.

**Checks.** The same kind of scratch checker as blog#46 (not committed),
now with two new rules: post 2 holds no real search (only `search=...`),
and post 3 names none of the app's sources by name or site and has no «»
quote. Bad samples failed every rule by name. A second checker read the
strategy file: red on the old one (9 failures), green after.

## 2026-10-23 — blog#53: the blog-post skill's identity follows decision 1245

**What.** The skill's identity block said "not traffic, not audience growth",
"Audience: nobody specific" and "Not selling anything". Decision 1245 says the
blog's main job is to get the products seen while it reads as a person wrote
it, and Stefan said yes to it in decision 1977. The block now names the four
products with their links, says who searches for a post, and lists blog#30's
format rules under "How a post gets seen". "Not selling" became "no sales
pitch and no calls to action, but the product is named and linked". Kept: not
a tutorial, honest about struggles, no numbered series, first person. The
Gemini prompt, step 1's questions, two structural tells (topic words in a
heading, the last paragraph) and the safe-link list now agree with it.
`CLAUDE.md` "What a post is for" points at the skill, and `changes.d/52.md` is
folded into it.

**Checks.** `tests/blog-post-skill.test.mjs` went red on 6 of 7 tests before
the edit (the old lines, no "products seen", em dashes, the Gemini prompt,
`CLAUDE.md`'s "until Stefan picks"). The seventh, the kept rules, passed
first; changing "Not a tutorial" made it fail. `STRATEGY.md` is left alone:
its Now 2 is this issue, and blog#54 cites Now 3 by number.

## 2026-10-23 — blog#52: new titles for the 4 old posts, slugs kept

**What.** Stefan's yes to blog#30's proposal (decision 1977). The 4 posts
from August and September get a `title` and `description` in the words a
searcher types: the product or tool and the problem. Slugs, file names and
`pubDatetime` stay, so no URL changed. *I can't tell if any of it worked*
opens with an update note that its Change of Address claim was wrong, linking
`how-ps-db-got-indexed-by-google`. *268 copies* links ps·db at its first
mention. Each post's closing twist line is gone. No other body line changed.

**Checks.** A scratch checker (not committed) compares each post with
`origin/main`: slug and date kept, title and description changed, product
words present, no em or en dash, the twist lines gone, and every removed or
added body line on an allow list. It failed 33 rules on the old text. A
planted `49 MB` → `48 MB` failed it on that line. The built sitemap lists the
same 29 URLs as the live one. The headings, the mid-post "That one sat with
me for a while." and `STRATEGY.md`'s Now 1 were left alone: the issue's list
does not touch them, and blog#53 and #54 cite Now 2 and Now 3 by number.

## 2026-10-22 — blog#50: strategy draft

**What.** `strategy/STRATEGY.md`, 78 lines, with no status line: the merge
after Stefan's yes is the approval (the issue's rule, changed 2026-10-22).
The six headings the issue names, in its order, each with a `Source:` note.
"Now" holds work not yet done: the 4 retitles and the skill text after his
yes to blog#28's proposal, and the PageSpeed numbers for the 3 Nov post.
Every claim comes from `CLAUDE.md`, `README.md`, `about.md`, the blog-post
skill, this log and the issues and PRs it names. Four gaps went to "Open
questions", not into the text: the skill's "not traffic" against decision
1245, which number means "seen", what comes after the 17 November post, and
whether app users are readers too.

**Checks.** A scratch checker (not committed) asserts the issue's rules: at
most 80 lines, no status line, the six headings in order, a `Source:` note
in each, three steps under "Now" that are neither done work nor a bare
decision, no em or en dash. A bad sample failed 10 rules by name; the length
rule passed at 80 lines and failed at 81. The first draft failed the review
rules: a status line, a step for posts already merged, and a step that only
repeated an open question.

## 2026-10-21 — blog#48: shared_checks 1.7.0 → 1.7.1

**What.** `python3 scripts/shared_checks.py update shared_checks 1.7.1`, one
run (1.7.0 hands over to the new copy, which wrote the pin again). 1.7.1
(buildforge-starter#186, from #184) changes only the adopt note at the top of
the file, which now names `shared_checks 1.7.1` and `secrets 1.3.0`, and its
`__version__`. The file stays 100755 and the lock keeps `"executable": true`.
The starter's README adds nothing for `shared_checks` beyond `update`; its new
text is about the `secrets` workflow, which blog does not pin.

**Evidence.** The starter's tests at `shared_checks-v1.7.1` (the five files
that name `shared_checks`) ran on blog's file, in the extracted tree with every
file `git add`ed. 1.7.0 from `main`: 40 failed, 719 passed. Most of the 40 fail
only because the old bytes are not the starter's pinned bytes. The one that
tests the release itself is
`test_the_adopt_commands_name_the_releases_the_lock_pins[the pin tool's adopt
note]`, which printed the old note with `ref=shared_checks-v1.7.0` and
`update secrets 1.2.0`. 1.7.1: 759 passed, 19 skipped (about 6 minutes per
run). `npm test`: 32 pass, the same names as on `main`. With `__version__` set
to `"1.7.2"` by hand, only `every shared part is the release its pin names`
failed (`REFUSING: scripts/shared_checks.py is not the release its pin
names`). With the file restored, it passed.

## 2026-10-20 — blog#46: post on keeping the Actions token from pull request code

**What.** `src/content/posts/github-actions-token-fork-pr.md`, dated 17
November 07:00 UTC, one week after the 10 November post. It tells how the
starter's secret scan first dropped the token from the scanner's step, why
that was not enough (`$GITHUB_ENV`, `$GITHUB_PATH`), and the two fixes:
the token only in steps before any checkout code, and `python3 -I` in every
step that holds it. Facts come from the starter's two private PRs, their
issue and log entries, its README section on the scan, its workflow, and
the two ps·db PRs whose reviews found the gaps. The post names and links
none of them: the starter is private, so it is not linked either. Public
links only: ps·db, GitHub's docs, actions/checkout, Python's and bash's
manuals.

**Checks.** The same kind of scratch checker as blog#42 (not committed), 11
rules: no em or en dash, no second person, `draft: false`, the go-live date,
the slug, a real tag, a title of at most 60 characters with `GITHUB_TOKEN`
and "fork" in it and "secrets" in the description, no stock phrase, no
internal detail (runner labels, repo and PR numbers), ps·db linked at its
first mention, and every number found in the sources. Two bad samples failed
every rule by name; the link rule needed the second one, because the first
sample linked ps·db later in the text. The review of the PR then added
lines the post must not hold, each seen red on the old draft first: a claim
that every project runs the scan, and a pull request reaching the `since`
step (its `if:` skips pull requests).

## 2026-10-20 — blog#42, #43, #44: three scheduled posts

**What.** Three posts, one a week, each dated 07:00 UTC so the 07:05 run
publishes it (blog#9):

- `vedlikeholdsloggen-fact-check-gate.md`, 27 October: the source-check
  ledger that fails CI for a text with no clean AI check, and the finding
  that a heading must be read with its paragraph.
- `ps-db-phone-speed-two-rounds.md`, 3 November: two rounds of phone speed
  work, with PageSpeed and the agent's phone setup before and after.
- `ps-db-pages-survive-chrome-translate.md`, 10 November: the crash under
  Chrome's page translation, and why the known fix was not enough.

Facts come from each app's private PRs, their issues and review threads, and
the Vedlikeholdsloggen rule file on its source check. The posts name none of
them. Before the first post, the last three posts were read for marketing
lines (listed in the PR).

⚠️ **Round two of the speed work has no PageSpeed "after" yet.** It went live
on the evening of 19 October, and the app's own follow-up runs PageSpeed on
22 October. The post says it was written before that run. If the numbers are
in before 3 November, they can go into the post.

**Checks.** The same kind of scratch checker as blog#27 (not committed), 10
rules, now with a required-link rule for the App Store page. A bad sample
failed all 10 by name. The number rule read the source PRs and issues; its
first run on the speed post failed two LCP figures that were only in an
issue comment, so the issues joined the sources.

## 2026-10-20 — blog#27: post on the Vedlikeholdsloggen 1.2 launch

**What.** `src/content/posts/vedlikeholdsloggen-1-2-history-per-thing.md`,
dated 2026-10-19, the day 1.2 went live in the App Store (the issue's
comment). Facts come from the app's private issues on the equipment list,
the Hjemmet tab, history per thing and the task-linking fix, and from its
store listing. The post names none of them. Each claim about 1.2 was
matched by hand to the 1.2.0 release note or the store description.

**Checks.** The same kind of scratch checker as blog#28 and blog#35 (not
committed), 9 rules: no em or en dash, no second person, the product linked
at its first mention, `draft: false`, the go-live date, a real tag, no stock
phrase, no internal detail, and every number in the prose found in the
sources. A bad sample failed all 9 by name. Its first link rule passed
nothing: the window after the first mention was 3 characters shorter than
the link, so it was widened before the post passed.

## 2026-10-20 — blog#39: shared_checks 1.6.0 → 1.7.0

**What.** `python3 scripts/shared_checks.py update shared_checks 1.7.0`, run
twice. 1.7.0 (buildforge-starter#176) has two changes. An `update` of
shared_checks hands over to the new copy, so the new copy writes the pin.
The pin also refuses an executable file whose lock has no `executable`. 1.6.0
cannot hand over, so the starter's adopt note says to run `update` once more.
Here the second run changed nothing: 1.6.0 already copies the mode, and 1.7.0
adds no lock field. Every file this repo pins is 100644 with no flag, or
100755 with the flag, so the new refusal flags nothing. No step beyond
`update` applies. From 1.7.0 on, one run is enough.

⚠️ blog#37's entry below says a bump from 1.6.0 needs one run. For 1.7.0 that
happened to be true, but only because 1.7.0 adds no lock field. The starter's
rule is: a copy before 1.7.0 cannot hand over, so run `update` twice.

**Evidence.** The starter's tests at `shared_checks-v1.7.0` (the same five
files as blog#37) ran on blog's file, in the extracted tree with every file
`git add`ed. 1.6.0 from `main`: 40 failed, 710 passed, among them
`test_an_executable_file_whose_pin_does_not_say_so_fails_the_pin`
(`assert (1, 1, False) == (0, 1, True)`). 1.7.0: 750 passed, 19 skipped.
`npm test`: 32 pass, the same names as on `main`. With `"executable": true`
taken out of the lock, `every shared part is the release its pin names`
failed (`REFUSING: scripts/shared_checks.py is executable, and its pin does
not say so`). With the lock restored, it passed.

## 2026-10-20 — blog#37: shared_checks 1.5.0 → 1.6.0

**What.** `python3 scripts/shared_checks.py update shared_checks 1.6.0`, run
twice. 1.6.0 (buildforge-starter#166) pins `secrets.yml` and
`.githooks/pre-commit` as releases, reads a version from a
`# __version__ = "x.y.z"` comment line, and copies each release's executable
bit. A pin marked `executable` now fails when the file lost the bit. This
repo has no `secrets.yml`, no hook and no `check_secrets.py`, so no step
beyond `update` applies.

⚠️ **The first `update` is run by the old tool**, so it took the new bytes
but not the release's mode: the file stayed 100644 and the lock had no
`executable`. The second run, by 1.6.0 itself, made it 100755 and wrote
`"executable": true`, as the starter's own lock has it. A later bump from
1.6.0 on needs one run.

**Evidence.** The starter's tests at `shared_checks-v1.6.0` (the same five
files as blog#33) ran on blog's file, in the extracted tree with every file
`git add`ed. 1.5.0 from `main`: 36 failed, 638 passed, among them
`test_a_file_that_cannot_hold_python_declares_its_version_in_a_comment`
(the old copy refuses `secrets.yml` and `pre-commit`: no version it can
read). 1.6.0: 674 passed, 19 skipped. `npm test`: 32 pass, the same names as on
`main`. With the executable bit taken off, `every shared part is the release
its pin names` failed (`scripts/shared_checks.py is not the release its pin
names`); with it back, it passed.

## 2026-10-15 — blog#35: post on how fast agent setups change

**What.** `src/content/posts/how-fast-agent-setups-change.md`, from the
board's Market card issue and its plan's "Market signals" (both private, so
the post names neither). Every number is quoted from those two, with its
week. The voice and format check (decision 1245) is in the PR, as for
blog#28; the older posts are not rewritten.

**Numbers.** The same kind of scratch checker as blog#28 (not committed):
11 rules, among them "every number in the prose is in the source text". A
bad sample failed all 11 by name. Its first number rule missed `999k`,
because a digit run followed by a letter never matched; it now allows a `k`
or `M` after the number and caught it. Each number was also matched by hand
to its table row and week.

**Phone width.** Two tables, of 5 and 6 columns (the model table has weeks as
columns, so its "Other" and "No trailer" rows make each week add to 100): at
390 px each is 358 px wide and the page has no side scroll (`scrollWidth`
390), measured on the built page.

**Playwright's browser.** The main checkout still has no `@playwright/test`,
and `chromium_headless_shell-1243` was gone from the cache again. With
`PLAYWRIGHT_SKIP_BROWSER_GC=1` on `playwright install --only-shell chromium`
it was fetched, and `chromium-1248` and both other shells stayed (listed
before and after). blog#28's run without the flag deleted them.

## 2026-10-15 — blog#33: shared_checks 1.4.0 → 1.5.0

**What.** `python3 scripts/shared_checks.py update shared_checks 1.5.0`,
nothing else. 1.5.0 (buildforge-starter#153) changes only the adopt note and
two messages: a private repo's `docs` and `scan` jobs now run on
`home-light`, and a starter-made repo must also update
`tests/_runner_switch.py` and its readers. This public repo has neither job
nor those tests, so no step beyond `update` applies.

**Evidence.** The starter's tests at `shared_checks-v1.5.0` (the same five
files as blog#29) ran on blog's file, in the extracted tree with every file
`git add`ed. 1.4.0 from `main`: 28 failed, 585 passed, among them
`test_the_adopt_note_names_the_runner_the_scan_takes_in_a_private_repo`
(`('home-light', None)`: no "Since 1.5.0" sentence). 1.5.0: 613 passed, 19
skipped. With the files only `git init`ed and not added, 3
`test_claude_rules.py` cases fail on both copies (rule patterns and the docs
check find no tracked file); that is the harness, not the part. `npm test`:
32 pass, the same names as on `main`. A hand edit of `__version__` failed
`every shared part is the release its pin names`; the restore passed it.

## 2026-10-15 — blog#29, blog#31: shared_checks 1.1.0 → 1.4.0, psi 1.1.0 → 1.2.0

**What.** `python3 scripts/shared_checks.py update shared_checks 1.4.0` and
`update psi 1.2.0`, nothing else: no page, CSS or app file changed.
shared_checks 1.2.0 to 1.4.0 move a private repo's `secrets.yml` and
`docs-checks.yml` jobs to the `home` runner, keep a Dependabot branch off
`home`, and refuse a `dependabot.yml` that renames Dependabot's branch. This
public repo has neither workflow and no `dependabot.yml`, so no step beyond
`update` applies. psi 1.2.0 (buildforge-starter#113) fails a run only on
performance; another category with no score is named and prints `-`. The
README's psi lines say so.

**Evidence.** No blog suite runs either part's own tests. So the starter
at each tag was extracted to a scratch folder, and its tests ran with the
blog's file in place, in a venv with pytest and pyyaml. shared_checks
(`tests/test_secrets.py`, `test_workflow_ceilings.py`, `test_log_entries.py`,
`test_claude_rules.py`, `test_targets.py` at `shared_checks-v1.4.0`): 1.1.0
from `main`, 31 failed, 480 passed (among them
`test_the_pin_refuses_a_dependabot_yml_that_renames_dependabots_branch`);
1.4.0, 511 passed, 15 skipped. psi (`parts/tests/test_psi.py` at
`psi-v1.2.0`): 1.1.0, 6 failed, 44 passed (`mobile run @ m1: failed, no
accessibility score`); 1.2.0, 50 passed. `npm test`: 32 pass, the same names
as on `main`. A one-byte hand edit to each new file failed `every shared part
is the release its pin names`; the restore passed it.

## 2026-10-14 — blog#28: post on how ps·db got indexed, and a voice check

**What.** `src/content/posts/how-ps-db-got-indexed-by-google.md`, from
ps-db#205's comments and the 2026-10-14 re-measure (ps-db#448). Before it,
the voice and format check that Stefan asked for (decision 1245): its answers
and a change proposal for the older posts are in the PR, and the older posts
are not rewritten. The post is written the changed way: a title in the words
a searcher uses, the product linked at first mention and at one game page,
plain short sentences, and no closing twist line.

**Numbers.** Every number in the post was matched by hand to its line and
date in the sources. A scratch checker (not committed) also failed the post
on any number absent from the source text. Its first version passed a
made-up `73`, because `73b` in a commit hash matched; it now skips URLs and
digits joined to letters, and then failed the bad sample on all 10 rules.

**Older facts that changed.** The newest sample is 124 of 300 (41%) on
2026-10-14; the issue's "37%" is the 2026-09-30 figure, which the post gives
in its list. The 2026-08-08 post said Change of Address was the signal Google
wanted; ps-db#205 found on 2026-08-09 that the old domain was at 0 indexed
too, and the new post says that it was wrong.

## 2026-10-08 — blog#25: psi 1.0.1 → 1.1.0

**What.** `python3 scripts/shared_checks.py update psi 1.1.0`, nothing else:
no page, CSS or app file changed. psi 1.1.0 (buildforge-starter#112) signs in
with `PSI_API_KEY` when it is set, with no `google-auth`, and masks the key in
all it prints or saves. `--category` adds accessibility, best-practices and
seo scores beside performance. The README's psi lines say both.

**Evidence.** Nothing in this repo's suites runs psi; its tests live in the
starter. So the starter's `parts/tests/test_psi.py` at tag `psi-v1.1.0` ran
against this repo's file, with the starter's parts venv. On psi 1.0.1 from
`main`: 15 failed, 30 passed (`AssertionError: a token was fetched with
PSI_API_KEY set`, `unrecognized arguments: --category`). On the bumped
`tools/psi.py`: 45 passed. `npm test`: 32 pass, the same names as on `main`.
A one-constant hand edit to the new `tools/psi.py` failed `every shared part
is the release its pin names`; the restore passed it.

## 2026-10-04 — blog#23: nginx_rig 1.1.0's serve-dir replaces tests/serve_dist.py

**What.** Three shared parts moved up with the pin tool: nginx_rig 1.0.0 →
1.1.0, css_tokens 1.0.0 → 1.1.0 and psi 1.0.0 → 1.0.1. `tests/serve_dist.py`
(blog#21) is gone. buildforge-starter#109 built the same thing once, as
nginx_rig's `serve_dir()` and `serve-dir` command, and fixed two faults the
copy here still had: a signal during nginx's start could leave nginx running,
and a path with a space failed `nginx -t`.

- `tests/test_nginx.py` serves its stub site with `nginx_rig.serve_dir()`. On
  1.0.0 it failed (`module 'nginx_rig' has no attribute 'serve_dir'`); on
  1.1.0 the same 8 tests pass. With the hidden-file `deny` cut from
  `nginx.conf`, only `test_a_hidden_file_is_refused` failed.
- `NGINX_RIG=1 npm run test:pages` runs
  `python3 tests/nginx_rig.py serve-dir nginx.conf dist --port 4177` as
  Playwright's server, still stopped with SIGTERM. Result: 112 passed, 0
  skipped, the same count as blog#21's run, and no rig nginx left after it.
  CI still serves the build with `astro preview` and adds the CSP itself.
- css_tokens 1.1.0 reads an `.astro` file's `<style>` blocks, `style="..."`
  attributes and `class` values, Tailwind's `-(--name)` among them. It passes
  on this repo with no new `--defined`. A `var(--no-such-token)` put in a
  footer `style` attribute, and then a `p-(--no-such-token)` class, each
  failed `npm test`. ⚠️ It no longer reads `<script>` blocks, which 1.0.0
  read as CSS: BackToTopButton's `var(--accent)` in a backtick string is now
  unchecked. `--accent` is defined, so nothing is hidden today.

## 2026-10-04 — blog#21: the security headers on every page, with a CSP that fits

**Why.** Live pages had no CSP, no Referrer-Policy and no HSTS. nginx drops a
level's `add_header` lines in any block that sets one of its own, and 4 blocks
did: `/_astro/`, `/pagefind/`, images and `\.html$`. Every page went through
the last one.

**nginx: a `map`, not an `include`.** Two `map`s at the top of `nginx.conf`
pick `Cache-Control` and `Pragma` by `$uri`, and only the `server` level calls
`add_header`. The locations keep `expires` and their logging. The `.html`
location had nothing left, so it is gone. This needs no second file, so the
`Dockerfile` is unchanged, and no block can drop a header by forgetting an
`include`. The cost: a cache rule's path is written twice, in the map and in
its location. `map` must sit at `http` level, which a `conf.d` file is.

- `tests/check_nginx_headers.py` is buildforge-starter's check, pinned at
  1.0.0. `tests/nginx-headers.test.mjs` runs it in `npm test`. Before the fix
  it named the 4 blocks; after it, 0.
- `tests/test_nginx.py` asks for the 3 headers on `/`, `/posts/x/`,
  `/_astro/x.css`, `/pagefind/x.js`, `/x.png`, `/robots.txt` and a 404. Before
  the fix: 18 misses (6 paths × 3 headers; only `robots.txt` had them).
- The cache headers are as before: `/_astro/` and images
  `max-age=31536000, public, immutable`, `/pagefind/` `max-age=86400, public`,
  pages `no-cache, must-revalidate` and `Pragma: no-cache`, `robots.txt` none,
  and a 404 none. Those tests passed before the fix, so each was seen to fail
  on a broken copy of `nginx.conf`: one map line cut, or the map's default
  changed. Each break failed only its own test.

**The inline scripts.** The built site had 6 kinds of inline script that run,
not the issue's 5. `Layout.astro:118` was the PostHog snippet blog#17 removed.
Astro had inlined 3 more by itself (`Header`, `Main`, `BackButton`): it puts a
bundled `<script>` under 4 KB into the page. The other 3 were `is:inline`:
`BackToTopButton`, `Comments` (`define:vars`) and the post page's script. The
JSON-LD blocks are data, which a CSP does not block. The only outside origin
the code calls is `giscus.app`.

- `astro.config.ts` sets `vite.build.assetsInlineLimit` so a `.js` file is
  never inlined. Small stylesheets and images keep Vite's rule.
- The 3 `is:inline` scripts are bundled modules now. A module runs once per
  visit, so each one does its work on `astro:page-load`, which a full load and
  a client-side link both fire. The post page's script moved to
  `src/pages/posts/[...slug]/_scripts/post.js` as it was, as plain JS, so
  `astro check` does not type it. Only its start-up changed, and 2 `window`
  globals became module variables.

⚠️ **Found: a post reached from another post had no comments.**
`define:vars` makes Astro print the script without its `data-astro-rerun`, and
Astro 7 runs a script without it once per visit. So after a link from one post
to the next, the giscus loader did not run. The new check found it with no CSP
at all, on the code before this change. It is fixed by the move to
`astro:page-load`.

**The CSP.** Two additions, each found by a failed check:

- `'wasm-unsafe-eval'` in `script-src`: Pagefind compiles WebAssembly. It
  allows no JavaScript `eval`. ⚠️ Chromium reports this block only as a
  console line, with no `securitypolicyviolation` event, so the check reads the
  console too. And Pagefind searches in a worker, which takes the CSP of its
  own script's answer, so the check adds the CSP to every answer, as nginx
  does, not only to pages.
- `https://giscus.app` in `style-src`: giscus loads `default.css`. Only the
  run on a real nginx found this, because CI blocks giscus.app.

The PostHog hosts the issue names were already gone (blog#17).

**The browser check.** `tests/csp.spec.mjs` opens every page in the sitemap
and the 404 page under the CSP, and fails on any violation. It also checks
that search finds a post, and that a post's scripts work: the progress bar,
the heading links, the copy buttons, the giscus loader and back-to-top. It
does so on a full load, after links home → post → post, after Back, and on a
tag page afterwards (which must get none of them). In CI it runs on
`astro preview` with the CSP added from `nginx.conf`. With `NGINX_RIG=1`,
`tests/serve_dist.py` serves `dist/` on a real nginx, and giscus loads for
real. Result on 2026-10-04: 112 passed (desktop and 390 px), and no nginx was
left running. Playwright stops its server with SIGKILL by default, which would
leave nginx serving, so the config asks for SIGTERM.

## 2026-10-04 — blog#19: adopt the starter's shared parts (psi, css_tokens, nginx_rig)

**What.** Three parts of buildforge-starter, each pinned byte for byte in
`scripts/shared-checks.lock` by the pin tool `scripts/shared_checks.py`
(shared_checks 1.1.0, the first version with `--into`):

- `tools/psi.py` (psi 1.0.0): PageSpeed Insights medians, measured on
  Google's servers, never on this busy host. Run by hand; nothing in CI.
- `tests/css_tokens.py` (css_tokens 1.0.0): every `var()` names a defined
  token. `tests/css-tokens.test.mjs` runs it over the 3 stylesheets and the
  29 `.astro` files as one cascade.
- `tests/nginx_rig.py` (nginx_rig 1.0.0): a real nginx with no docker.
  `tests/test_nginx.py` serves the real `nginx.conf` over a stub site.

`tests/shared-checks.test.mjs` runs the pin tool in `npm test`, so a hand edit
to a part fails CI.

**css_tokens.** Alone it found 3 misses, all in `src/styles/theme.css`:
`--font-space-grotesk`, `--font-ibm-plex-sans` and `--font-ibm-plex-mono`.
Astro's font API sets them from `astro.config.ts` (`cssVariable`), outside any
CSS, so the test names them with `--defined`. Then 0 misses.

⚠️ **It sees only part of an `.astro` file** (found in the PR's self-review).
The part reads any file not named `.html` as plain CSS, and plain CSS drops
quoted text. So a `var()` in a `style="..."` or `class="..."` value is never
read, and a Tailwind `-(--name)` class has no `var(` to read at all.
`<style>` blocks and backtick strings are read. On 2026-10-04 every `var()` in
an `.astro` file sat in one of those (`src/pages/search.astro`'s `<style>`,
`BackToTopButton.astro`'s template string), so nothing is hidden today. The
one `-(--name)` class, `top-(--file-name-offset)`, names a token set inline by
`src/utils/transformers/fileName.js`. A wider read belongs in
buildforge-starter's part.

**nginx.** The test checks that `/` and `/posts/x/` answer
`no-cache, must-revalidate`, that `/_astro/x.css` is immutable, that an unknown
path is a 404 with `404.html`, that `/.env` is a 403, and that `/robots.txt`
carries the CSP. Each was seen to fail: six scratch copies of `nginx.conf`,
each with one piece cut, each failed only the test written for that piece.

⚠️ **`/_astro/` sends two `Cache-Control` headers**: `expires 1y` sends
`max-age=31536000`, and the block's `add_header` sends `public, immutable`.
A client that reads one header sees only `max-age`. The first draft of the
test did that and failed on the real config. It now joins all of them, as a
browser does. Live, Cloudflare joins them into one.

**Not asserted: the CSP on pages.** buildforge-starter's
`check_nginx_headers` 1.0.0 names the 4 blocks that drop the server's
`Strict-Transport-Security`, `Referrer-Policy` and `Content-Security-Policy`:
`location ^~ /_astro/`, `location ^~ /pagefind/`, the image block, and
`location ~* \.html$`. Live `/` still carries neither the CSP nor the
`Referrer-Policy` (`curl`, 2026-10-04). Fixing that is its own issue: a CSP
that reaches the pages for the first time needs a live check of giscus, and
blog#17 found inline scripts the CSP as written would block.

**Found in a shared part, not fixed here.** `nginx_rig.serve` leaves nginx's
stderr pipe open, so a run prints one `ResourceWarning: unclosed file`. The
part is pinned, so the fix belongs in buildforge-starter.

## 2026-09-29 — blog#17: remove the PostHog snippet that never ran

**Decision.** The blog has no analytics. Stefan chose this on the board
(decision 386). buildforge.cloud dropped PostHog on 2026-09-11 so it needs no
cookie banner, and the blog now matches it. Search Console still gives the
blog's search numbers.

**Why the snippet never ran.** `src/layouts/Layout.astro` held it as a
`{'...' + "..."}` expression inside `<script is:inline>`. Astro prints an
expression there as text. The built page held `<script>{'!function(t,e){…`, so
the browser read a block with a string in it and did nothing. PostHog had 0
events from `blog.buildforge.cloud` in 365 days (measured 2026-09-29, in the
issue). The project key still shipped on every page.

**What was removed.**

- The snippet and its comment in `src/layouts/Layout.astro`.
- `https://eu.i.posthog.com` and `https://eu-assets.i.posthog.com` from the
  `script-src` and `connect-src` of the CSP in `nginx.conf`.
- The Analytics text in `CLAUDE.md` and `README.md`, now true.

A grep for `posthog` and `phc_` found nothing else: no env var, no preconnect,
no package, and no post that names it.

**The check.** `tests/analytics.spec.mjs` walks `dist/` and fails when a built
page's scripts, `src` URLs or `<link>` tags, or any built `.js` file, name
PostHog or hold a `phc_` key. On the code before this change it failed on all
24 pages. Prose and JSON-LD are not checked, on purpose: this blog writes about
the tools its apps use, and a post about this very issue would name PostHog.
The rule is in `tests/analytics.mjs`, and `tests/analytics.test.mjs` checks it
without a build, including that `nginx.conf` names no tracker. Seven mutations
of the rule each failed the test written for them.

**Found on the way, not fixed: the CSP never reaches a page.** `nginx.conf`
sets its security headers with `add_header` at `server` level. nginx drops
those in any `location` that has its own `add_header`, and the `.html` location
has one (`Cache-Control`). So pages get no CSP and no `Referrer-Policy`.
Measured 2026-09-29 with `curl -sI`: `https://blog.buildforge.cloud/` has
neither header; `/robots.txt`, whose location has no `add_header`, has both.
Whoever fixes this must also change the CSP itself: its `script-src` has no
`'unsafe-inline'`, and the built pages carry inline scripts (Astro's own
modules, giscus, and two `data-astro-rerun` blocks), so a CSP that reached the
pages as written would block them.

## CI gets the test browser without apt-get (#85)

`npx playwright install --with-deps chromium` in `ci.yml` runs apt-get, and a
dead apt mirror hung it 3 times on 2026-11-11 (decision 3428). The 3rd time,
run 43039293425, the job's 8-minute bound cancelled it, which held blog#84.

Picked the cache over the Playwright container. The container would run the
whole job in it, and the font-block step needs `sudo` and the runner's own
`/etc/hosts`, so that step would change. It is also a large image to pull
from another outside server on every run.

The first cut cached the browser and ran `--with-deps` on a miss. Its own
CI runs (43059194648, 43059782082) both missed and both hung in apt-get the
same day: `Temporary failure resolving 'azure.archive.ubuntu.com'`. The new
3-minute bound stopped the step with "has timed out after 3 minutes". So a
cache that apt-get must seed is never seeded while apt is down.

Now apt-get is out of the normal path. `ci.yml` reads the runner image
(`$ImageOS`, such as `ubuntu24`) and the `@playwright/test` version from
`package-lock.json`, and restores `~/.cache/ms-playwright` with
`actions/cache/restore` keyed on both. On a miss, `npx playwright install
chromium` downloads only the browser, from Playwright's own CDN. Then
`scripts/browser-libs.mjs` runs `ldd` on Chromium's binaries and runs
`playwright install-deps` (apt-get) only if a library is missing, or if it
could check nothing. The `ubuntu-latest` image ships Chrome, so the libraries
are normally there. `actions/cache/save` saves on a miss, after the page
tests pass, so only a browser that ran is cached.

Each of these steps has `timeout-minutes: 3`, so a hang names its step. The
restore and the save have `continue-on-error`: a stalled restore falls through
to the download, and a failed save does not fail the run. The save is a step,
not `actions/cache`'s post-job step, because a post step cannot take a bound.
`${{ env.ImageOS }}` would not work: the `env` context holds only the
workflow's own variables, so the image is read in a shell step.

A pull request's cache is visible only to that pull request. Before this,
every cache in the repo sat under `refs/pull/N/merge`, so each new PR started
cold. `ci.yml` now also runs on a push to `main`: its cache is visible to every
PR. GitHub evicts a cache nobody has read for 7 days; a PR that restores
`main`'s cache keeps it alive. `tests/workflows.test.mjs` pins the workflow
and `tests/browser-libs.test.mjs` the library check.

Measured on PR #86, run 43060909101. Attempt 1 missed: the browser download
took 9 s, the check printed "11 of 11 browser binaries checked: no library
missing.", and the cache was saved as `playwright-ubuntu24-1.63.0`. Attempt 2
restored it, skipped the download, ran no apt-get, and the job took 1m27s.
The save key is written out in full, not read from the restore's outputs: a
restore that timed out sets none.

## 2026-11-11 — the critical astro hole, and the high ones under it (#83)

The first weekly package scan (agent-orchestrator `alerts.py`, decision 3415)
found 41 open Dependabot alerts here: 1 critical, 16 high. The critical is
GHSA-26w7-cxv4-gfx2, remote code execution through astro's AVIF image
optimisation, fixed in astro 7.2.8. The worker's token gets HTTP 403 on the
Dependabot alerts API, so `npm audit` (the same GHSA advisories) was the
measure here.

`npm audit`, before → after: critical 1 → 0, high 9 → 0, moderate 10 → 11,
low 1 → 1. `npm audit --audit-level=critical` exited 1, and now exits 0. The
extra moderate is astro itself: its critical is gone, and two of its
advisories are left (below).

What changed in the lockfile:

- astro 7.2.0 → 7.2.9, `@astrojs/mdx` 7.0.5 → 7.0.8,
  `@astrojs/markdown-remark` 7.2.2 → 7.2.4. All three are inside major 7.
- brace-expansion, devalue, fast-uri, js-yaml, sharp, source-map-js, svgo, vite
  and zod went to their fixed patch or minor versions with
  `npm update <names>`.

Why not the newest astro (7.4.10): from 7.2.10 on, astro wants
`@astrojs/markdown-remark` ^7.3, and every `@astrojs/mdx` 7.x pins 7.2.x. So
astro 7.3.3, which clears its last moderate (GHSA-98hj-9722-w3j8, XSS in
JSX/MDX script and style content) and low (GHSA-mpr7-6m5w-76rw, CSS injection
in View Transitions), needs `@astrojs/mdx` 8. The issue allows a major update
only where the critical needs one, and the critical does not. For the same
reason, `npm audit fix` (without `--force`) stopped with ERESOLVE while
astro's range was `^`: it reached for astro 7.4.10. The self-review flagged
that `^7.2.9` keeps that trap, so astro is now pinned to exactly `7.2.9`, and
`npm audit fix --dry-run` resolves again (it shows astro as needing `--force`).

The built site: compared `dist/` before and after. With the content hashes in
asset names normalised, every HTML page is the same. The CSS gained `-webkit-`
prefixes (user-select, backdrop-filter, appearance, mask), which only Safari
reads. The JS changed in astro's ClientRouter (it now re-creates `<video>`
and `<audio>` on navigation) and in minifier output. Full-page Chromium shots
of a post and of /search/ are pixel-identical; the post's are in
`docs/plan/mockup/blog-83/`.

A side effect: the lockfile now has the two `@emnapi/*` entries that CLAUDE.md
says made `npm ci` refuse it, and `npm ci --dry-run` passed under npm 11.20.
That is a dry run on one npm, so CLAUDE.md's `npm install` advice stands until
a real `npm ci` (and npm 10) is tried.

New test: `tests/packages.test.mjs` (in `npm test`) holds each fixed
advisory's vulnerable range and fails when any locked copy, nested ones
included, is in it. It went red on the old lockfile for all ten packages. Four
mutations (range start, range end, prerelease order, nested copies) each
failed the test meant for them. A fifth test holds the astro pin while
`@astrojs/mdx` is on major 7; it went red on `^7.2.9`, and a mutation of its
cap failed it too.

## 2026-11-12 — #87: shared_checks 1.7.2

**What.** `python3 scripts/shared_checks.py update shared_checks 1.7.2`: the
pin tool and its pin, nothing else. Between the tags `shared_checks-v1.7.1` and
`-v1.7.2` the file changes only in its docstring (the adoption commands now
name check_secrets 2.0.0, secret_rules 1.0.0 and `--fetch`) and its
`__version__`. The README section at `shared_checks-v1.7.2` names no step
beyond `update` for a repo like this one.

**The gitleaks steps do not apply here.** 1.7.2 came with check_secrets 2.0.0,
where gitleaks does the scan, and the issue's comment lists five steps for it
(take `secret_rules`, `--fetch` gitleaks, and so on). blog pins no
`check_secrets`, `secret_rules`, `secrets` or `pre-commit`: its lock holds only
shared_checks, check_nginx_headers, css_tokens, nginx_rig and psi. So none of
the five was done, and no file was rescanned.

**A floor on the pin.** `tests/shared-checks.test.mjs` now also fails when a
part is pinned below the release `FLOORS` names. Today that is only
shared_checks, at 1.7.2. Before the bump it failed with `scripts/shared_checks.py
is pinned at 1.7.1, below its floor 1.7.2`. Versions compare as numbers: a
text compare passes `1.7.1` against `1.7.2` as it should, but fails `1.10.0`
against `1.7.2`, and the test's own case caught that mutation.

**Measured on a copy of the tree, with the main checkout's packages:** `node
--test tests/*.test.mjs`, 86 tests pass on `main` and 88 on the branch. The
names match, plus the two new tests. `python3 scripts/shared_checks.py` says
`OK: shared_checks 1.7.2, check_nginx_headers 1.0.0, css_tokens 1.1.0,
nginx_rig 1.1.1, psi 1.2.0`.

## 2026-11-12 — #89: shared_checks 1.7.5

**What.** `python3 scripts/shared_checks.py update shared_checks 1.7.5`: the
pin tool and its pin, nothing else. Between `shared_checks-v1.7.2` and `-v1.7.5`
the file changes in its docstring (the adoption commands now name
check_secrets 2.1.1 and secret_rules 1.1.0, and a move names every part a
scanner release brings) and its `__version__`. The floor in
`tests/shared-checks.test.mjs` moved from 1.7.2 to 1.7.5 first, and went red
with `scripts/shared_checks.py is pinned at 1.7.2, below its floor 1.7.5`.

**The release steps do not apply here.** The starter's README at
`shared_checks-v1.7.3`, `-v1.7.4` and `-v1.7.5` names one step beyond
`update shared_checks`: take the matching check_secrets (2.0.1, 2.1.0, 2.1.1),
secret_rules (1.0.1, 1.1.0) and secrets 2.0.0. All three releases are fixes to
that gitleaks scanner. blog pins none of those parts: its lock holds
shared_checks, check_nginx_headers, css_tokens, nginx_rig and psi, and the
repo has no `secrets.yml` or pre-commit hook. So no step was done, and no file
was rescanned.

**Measured on a copy of the tree, with the main checkout's packages:** `node
--test tests/*.test.mjs`, 88 tests pass, the same names as on `main`. `python3
scripts/shared_checks.py` says `OK: shared_checks 1.7.5, check_nginx_headers
1.0.0, css_tokens 1.1.0, nginx_rig 1.1.1, psi 1.2.0`. Two mutations of
`atLeast` in a scratch copy (equal counts as below; the last part ignored)
each failed `atLeast compares versions by number, not text`.

## 2026-11-13: #92: post on the secret scanner that skipped archive-like files

**What.** `src/content/posts/secret-scanner-skipped-files-that-looked-like-archives.md`,
queued for 2027-01-26 07:00 UTC, the week after blog#75's post. It tells
buildforge-starter PR #313 (check_secrets 2.1.0) as a story: the hole as
iso-pathfinder-buddy PR #29's self-review found it, why gitleaks 8.30.1
skipped the file, the padding idea #313 dropped, the read marker and the
one-byte retry, the last-line allowlist hole, and #313's two Known limits.
Neither private repo is named or linked. The post names ISO Pathfinder Buddy,
the public product, and links its public page first, so it is pinned in
`tests/posts.test.mjs`'s first-link test. `strategy/STRATEGY.md`: Now step 5,
and a Users line for readers who scan commits for leaked keys.

**Tests.** `tests/posts.test.mjs`'s `QUEUED` gained the post (and blog#93's),
red first with `no post with slug secret-scanner-...` and `Now does not name
blog#92`. The first-link test then caught the draft linking gitleaks before
the product. A date moved one day early turned `each queued post keeps its
date` red. STRATEGY.md hit 82 lines, so two wrapped lines were joined.

**Facts from outside PR #313**, read 2026-11-13: ps-db, vedlikeholdsloggen
and iso-pathfinder-buddy each closed their "Shared parts up to date:
check_secrets 2.1.0" issue on 2026-11-12 (#732, #282, #32), which the post's
last paragraph says.

**The queued posts are not measured by `npm run test:pages`.** A production
build leaves a future post out, so the contrast and CSP walk never opens it.
To measure them, both posts were dated 2026-11-13 for one build and one
`playwright test` run (184 passed, the two new pages included, desktop and
390 px), then given their queued dates back.

## 2026-11-13: #93: post on nightly database backups with a write-only key

**What.** `src/content/posts/nightly-database-backups-write-only-ssh-key.md`,
queued for 2027-02-02 07:00 UTC, the week after blog#92's post. Facts from
the two issues and PRs that #93 names: the weekly whole-server backup before;
dump, keep 14 days, send with rsync over ssh, NAS pull; the `rrsync -wo
-no-del -no-overwrite` key, one per app, and the NAS's read-only second key;
the runner's account not being the one with the route home, and the review
finding that its route ran a binary from the everyday user's home folder; the
default-branch guard; the fakes and the mutation counts (30 and 43); the
second worker stopping because the first workflow was not on the default
branch yet; the `.gitignore` `parts/` catch; the 12 Nov proof run. No repo,
app, host, user name, folder path or IP is in the post, and no word on how
the server reaches home (grepped).

**Facts from outside the two PRs**, read 2026-11-13 with `gh run list` and
`gh run view --log-failed`: both first scheduled nights started more than six
hours after their cron time, after the NAS pull. The first app's run was
green; the second's was red because its key was not made yet. A restore
drill PR for the second app merged on 2026-11-13. The post says both.

**Tests.** As in `92.md`: the post is in `QUEUED` and STRATEGY.md's Now
step 5, both seen red first. No first-link pin: the post has no product,
since both apps are private.

## 2026-11-14 — #91: shared_checks 1.10.3

**What.** `python3 scripts/shared_checks.py update shared_checks 1.10.3`: the
pin tool and its pin, nothing else. The floor in
`tests/shared-checks.test.mjs` moved from 1.7.5 to 1.10.3 first, and went red
with `scripts/shared_checks.py is pinned at 1.7.5, below its floor 1.10.3`.
`python3 scripts/shared_checks.py` then says `OK: shared_checks 1.10.3,
check_nginx_headers 1.0.0, css_tokens 1.1.0, nginx_rig 1.1.1, psi 1.2.0`.

**What 1.7.6 to 1.10.3 add.** Since 1.8.0 the pin check also refuses a
workflow job whose tests need gitleaks with no fetch before them; since 1.9.0
that check is a part of its own, `fetch_first`
(`scripts/secretslib/fetch_first.py`). The pin tool loads it only when the
lock pins `check_secrets` 2.0.0 or later (`runs_gitleaks`). Blog pins no
scanner, so the check does not run here and no `fetch_first` is needed.

**The release steps do not apply here.** The starter's README at every tag
from `shared_checks-v1.7.6` to `-v1.10.3` names steps beyond `update
shared_checks` only for repos with the scanner: `fetch_first`,
`check_secrets`, `gitleaks_pin`, `secret_rules` and `secrets`, and "a repo
whose scanner runs gitleaks takes" `fetch_first`. Blog pins none of them.

**Checked.** `node --test tests/*.test.mjs`: 88 of 88 pass, with the same 88
test names as on `main`. A one-line hand edit to the new
`scripts/shared_checks.py` fails "every shared part is the release its pin
names", and only that test.

## 2026-11-14 — #96: shared_checks 1.11.1

**What.** `python3 scripts/shared_checks.py update shared_checks 1.11.1`: the
pin tool and its pin, nothing else. The floor in
`tests/shared-checks.test.mjs` moved from 1.10.3 to 1.11.1 first, and went red
with `scripts/shared_checks.py is pinned at 1.10.3, below its floor 1.11.1`.
`python3 scripts/shared_checks.py` then says `OK: shared_checks 1.11.1,
check_nginx_headers 1.0.0, css_tokens 1.1.0, nginx_rig 1.1.1, psi 1.2.0`.

**What 1.11.0 and 1.11.1 add.** Since 1.11.0, `update` refuses `--into` for
every part another pinned file loads by its path (the scanner, its rules, the
pin tool, the hook, the pinned workflows and their parts), where 1.10.3 only
refused it for `scripts/secretslib/`. 1.11.1 names the newer scanner releases
(fetch_first 1.6.0, gitleaks_pin 1.3.1, secret_rules 1.8.0) in its adoption
commands and docstring. blog places four parts, and none is on that list, so
the pins hold where they are. blog pins no scanner part, so the README's steps
after `update` do not apply.

**Tests.** `node --test tests/*.test.mjs`: 88 of 88 pass, the same 88 test
names as a run on `origin/main`.

**Also.** Folded `changes.d/91.md` into CLAUDE.md's "Shared parts".

## 2026-11-15 — #98: shared_checks 1.11.4

**What.** `python3 scripts/shared_checks.py update shared_checks 1.11.4`: the
pin tool and its pin, nothing else. The floor in
`tests/shared-checks.test.mjs` moved from 1.11.1 to 1.11.4 first, and went red
with `scripts/shared_checks.py is pinned at 1.11.1, below its floor 1.11.4`.
`python3 scripts/shared_checks.py` then says `OK: shared_checks 1.11.4,
check_nginx_headers 1.0.0, css_tokens 1.1.0, nginx_rig 1.1.1, psi 1.2.0`.
Under the new lock, the 1.11.1 file is refused (`REFUSING:
scripts/shared_checks.py is not the release its pin names`).

**What 1.11.2 to 1.11.4 add.** The starter's README at the tags
`shared_checks-v1.11.2`, `-v1.11.3` and `-v1.11.4` changes in three places. It
names newer scanner releases in the adoption command (fetch_first 1.7.0 to
1.9.0, secret_rules 1.8.1). It describes the exit and `BASH_ENV` cases
fetch_first 1.8.0 and 1.9.0 now catch. And since 1.11.3, `update` refuses
`--into` for `runner_tools` too. blog pins no scanner part and no
`runner_tools`, and its `psi` stays in `tools/`, so no step beyond `update`
applies.

**Tests.** `node --test tests/*.test.mjs`: 88 of 88 pass, the same 88 test
names as a run on `origin/main`.

**Also.** Folded `changes.d/96.md` into CLAUDE.md's "Shared parts".

## 2026-11-16 — #100: shared_checks 1.13.1

**What.** `python3 scripts/shared_checks.py update shared_checks 1.13.1`: the
pin tool and its pin, nothing else. The floor in
`tests/shared-checks.test.mjs` moved from 1.11.4 to 1.13.1 first, and went red
with `scripts/shared_checks.py is pinned at 1.11.4, below its floor 1.13.1`.
`python3 scripts/shared_checks.py` then says `OK: shared_checks 1.13.1,
check_nginx_headers 1.0.0, css_tokens 1.1.0, nginx_rig 1.1.1, psi 1.2.0`.

**What 1.12.0 to 1.13.1 add.** The starter's README at the tags
`shared_checks-v1.12.0`, `-v1.12.1`, `-v1.13.0` and `-v1.13.1` changes only
in its secret scanner sections. 1.12.0 splits `fetch_first` into
`fetch_first` 1.10.0 and `shell_reader` 1.0.0. 1.12.1 names `secret_rules`
1.9.0. 1.13.0 refuses a lock that drops a part a pinned file names on a
`__needs__` line, pins `status`, `test_secrets` and `test_init_script`, and
says to run `check_secrets.py` once after a move. 1.13.1 adds
`gitleaks_run` 1.0.0 for `check_secrets` 2.5.0 and moves the scanner's
release notes to the starter's `docs/SECRET_SCANNER.md`. blog pins no
scanner part, and none of its pinned files has a `__needs__` line, so no step
beyond `update` applies.

**Tests.** `node --test tests/*.test.mjs`: 88 of 88 pass, the same 88 test
names as a run on `origin/main`.

**Also.** Folded `changes.d/98.md` into CLAUDE.md's "Shared parts".

## 2026-11-16 — #102: shared_checks 1.13.3

**What.** `python3 scripts/shared_checks.py update shared_checks 1.13.3`: the
pin tool and its pin, nothing else. The floor in
`tests/shared-checks.test.mjs` moved from 1.13.1 to 1.13.3 first, and went red
against main's pin with `scripts/shared_checks.py is pinned at 1.13.1, below
its floor 1.13.3`. `python3 scripts/shared_checks.py` then says `OK:
shared_checks 1.13.3, check_nginx_headers 1.0.0, css_tokens 1.1.0, nginx_rig
1.1.1, psi 1.2.0`.

**What 1.13.2 and 1.13.3 add.** The pin tool itself changes in two places:
since 1.13.2 a pin with no version is no release (1.13.1 took one and then
failed with a KeyError, buildforge-starter#416), and every `scripts/initlib/`
file loads at its own path (buildforge-starter#415). The starter's README and
`docs/SHARED_PARTS.md` between `shared_checks-v1.13.1` and `-v1.13.3` name
new releases of the secret scanner parts, the `initlib` helpers,
`security_scan` 1.0.1 (actions at a commit SHA, buildforge-starter#430) and
`project_layout`. blog pins none of those, so no step beyond `update` applies.

**Tests.** `node --test tests/*.test.mjs`: 88 of 88 pass, the same 88 test
names as a run on `origin/main`.

**Also.** Folded `changes.d/100.md` into CLAUDE.md's "Shared parts", with the
floor this PR sets.

## 2026-11-19 — #104: a post on eight weeks of a Claude Code agent team, and its LinkedIn draft

**What.** One post, 9 February 2027 at 07:00 UTC, the first free week after
the 2 Feb post (blog#93): `building-an-ai-agent-team.md`. It says in its
first lines that AI wrote it and that Stefan edited it. Its spine: the
agents' code was the fast part, and each failure it tells sat in what was
built around the code. Six failures, from the issue's Facts: the CPU burners
(26 Sep), the compose test that replaced live containers (7 Jul) and the
hook after it, the instructions file that grew back to 108 KB, the board's
3 workers against a cap of 2, the related-memory line that measured as
noise, and 31 "waiting on you" alarms in a day. The session-start note
(Facts item 5) was left out: the issue allows 4 to 6.

**Three Facts that did not match their source** (the executive's review of
the PR). The 31 alarms are guard.py's: a worker whose turn ended, or whose
prompt waited, for 10 min, told to the executive, not questions for
Stefan. Until agent-orchestrator#222 (closed 3 Oct) a worker whose PR
waited on Stefan's UI yes alarmed too, so some of the 31 may have waited
on him. The post now tells it as measured, says the executive's review
caught its first draft's reading, and no longer claims Stefan was the
slowest part; the LinkedIn draft drops it. The 43
and 51 min are metrics.py's dispatch to merge, not issue to merge, and are
labelled so. The send-backs are 2 rounds in each lane's last 10 merges,
not 2 merges.

One number beyond the issue's Facts, read on 2026-11-19: the executive's
instructions file is 133 lines and 11,999 bytes against a 12,000-byte cap
(`wc -c`, and agent-orchestrator's own pair test for the cap). "Clear of
zero" for the 8 Oct memory run rests on agent-memory's README, whose 95%
range is +11.6 to +23.7. The README also shows the replacement note's 19.6%
sat just under its 1 in 5 bar when it was kept, which the issue's Facts do
not point out. Running-text numbers were cut to the ones a section turns on;
the rest are in the post's dated list.

**LinkedIn draft.** `docs/linkedin/building-an-ai-agent-team.md`, 159 words
by `tests/linkedin.mjs`'s count (155 without the URL and the 3 hashtags).
Nothing posts it. Its link answers 404 until the post goes live on 9 Feb.

**Tests.** `tests/linkedin.test.mjs` checks the draft rules: 120 to 200
words, "AI" in the first paragraph, the post's URL as the last line, 3
hashtags at most, no em dash, a post with the file's slug. It ran red against
a stub first. `tests/posts.test.mjs` pins the post in `QUEUED` (red: `no post
with slug building-an-ai-agent-team`, `Now does not name blog#104`) and
checks its first three lines name AI and say "edited". 13 mutations, each
killed by the test meant for it. Then 2 for the empty-draft test: one
survived, because `lines[0] ?? ""` never changed a result, so the fallback
was removed.

**Self-review (`code-review medium`), fixed.** The weekly merge counts in the
Facts added up to 624 against a total of 623. Counted again from
agent-orchestrator's merge commits in Oslo-time ISO weeks, weeks 39 to 46
give 55, 82, 114, 68, 63, 96, 43, 77: week 45 is 43, not the Facts' 44.
With 43 the list sums to 623, so the post keeps 623. (It said "over 620"
for one commit, before week 45 was settled.) The LinkedIn draft said
"for eight weeks I have run", which is wrong on its February posting date,
so it now says "since late September". The send-backs line was ambiguous,
and the opening dated every number 18 Nov when one is from 19 Nov. The
draft check read slugs with a regex; it now reads the front matter as YAML,
skips drafts and `_` files, and takes CRLF (`publishedSlug`). An issue
number such as `#104` no longer counts as a hashtag. 7 more mutations, each
killed.

**Page check before merge.** In a scratchpad copy only, with the post dated
18 Nov, `npm run build` then `npx playwright test`: 180 passed, 2 skipped
(the giscus checks, rig only). The post's page met AA and the CSP at both
widths.

**Found, not changed.** `buildforge-cloud/invoice-scanner` is public
(`gh repo list`, 2026-11-19), so `CLAUDE.md`'s "the org's only public repo"
is no longer true.

## 2026-11-19 — #106: the journey post on 24 Nov, the queued posts a week later

**What.** Stefan's card 4371: publish the journey post (blog#104) next week,
and move the others back one week. `building-an-ai-agent-team.md` goes from
9 Feb 2027 to 24 Nov 2026, 07:00 UTC. The 11 posts queued from 24 Nov to
2 Feb each move 7 days later, so 2 Feb's (blog#93) is now 9 Feb. STRATEGY.md's
Now is regrouped by the new dates, and step 4's "before" dates follow their
posts (19 Jan for blog#73, 26 Jan for blog#75, 9 Feb for blog#93).

**Checks.** `QUEUED` in `tests/posts.test.mjs` now pins all 12 queued posts,
from 24 Nov on (it started at 8 Dec). Red first: `building-an-ai-agent-team`
was 2027-02-09, expected 2026-11-24. Every old date was grepped outside this
log: each hit is a new date or a reading date. The one link between queued
posts (22 Dec to 1 Dec) still points back in time.

**Not changed.** This log's older entries keep the dates they had when they
were written. Parked blog#81 and #82's next free date is now 16 Feb 2027 or
later.

## 2026-11-19 — #107: the agent-team story as a LinkedIn Article

**What.** `docs/linkedin/building-an-ai-agent-team-article.md`, the journey
post (blog#104) as a LinkedIn Article: headline "I ran Claude Code as a team
of AI agents for eight weeks" (56 characters), 1,070 words, 8 sub-heads,
paragraphs of 3 sentences at most, and a closing question. It uses only
facts and numbers from the merged post; each number is checked against it.
Its cover, `building-an-ai-agent-team-cover.png`, is a 1920 x 1080 text card
in the post's OG-image design, drawn by `scripts/linkedin-cover.mjs`.
`building-an-ai-agent-team.md` is now the Article's share text: 80 words,
the hook first, the same closing question, no URL. (Figures as of the
second round, below.)

**Research** (sources in the PR body). LinkedIn Help: a cover is best at
1920 x 1080, cropped to 16:9; the search title is cut at 60 characters and
the search description is the first lines, 140 to 160 characters. Articles
reached 0.69 times an average post's reach from March 2025 to February 2026
(AuthoredUp), because the feed shows a card that takes a click, so a short
share post carries the reach. A post shows about 140 characters on a phone
before "see more". 2026 guides: a sub-head every 200 to 300 words,
paragraphs of 2 or 3 sentences, 1,000 to 2,500 words, a closing question.
Link studies disagree (Metricool 2025: links gave 13.6% more interactions;
others report less reach), and hashtags are a minor factor.

**Voice check** (the issue's first step). Lines of the post that read as a
blog post, not as LinkedIn: the two relative links ("I wrote about [its first
day](/posts/the-bugs-were-in-the-brakes/)"), which break off the blog; the
three repo names (agent-orchestrator, agent-os, agent-memory), which mean
nothing to a reader there; the nine-line dated numbers list and the weekly
row "55, 82, 114, 68, 63, 96, 43, 77", a table on a phone; the confidence
range "-2.7 to +10.7"; "This post went the same way", about the post itself;
and the journal close "I wrote this on 19 November. The next step is mine".
The Article names what each tool does instead of its repo, keeps a few
numbers in the running text, links the post once for the full list, and
ends with a question.

**Checks.** `tests/linkedin.mjs` gains `articleProblems`, `shareProblems`,
`postText`, `pngSize`, `pngTitle`, `titledPng` and `coverProblems`;
`tests/linkedin.test.mjs` runs them on every `<slug>-article.md`, its cover
and its share text. Red against stubs first (17 tests, then 7 more for the
review fixes). 38 mutations, each killed by its own test.

**Review fixes** (`code-review medium`, 7 nits, all fixed). The cover holds
its headline in an iTXt "Title" chunk, and the test fails when it is not the
Article's headline, so a retitled Article needs a new cover. sharp reads that
chunk back, but it ignores a bad CRC, so each chunk's CRC is checked apart.
The number check skips a link's address and reads 1,000 as 1000. A numbered
or `*` list item counts alone, e.g., i.e. and vs. end no sentence, and a
paragraph glued to its sub-head is counted. The 160-character preview skips
link addresses. The cover script finds its files from its own path.
AGENTS.md's draft rules now say a draft beside an Article is its share text.
From the self-review checklist: an Article saved with CRLF reads as with LF,
and the real cover must end in IEND, so a write cut short fails.

**Second round** (the executive's review, changes needed). The first
Article was a re-cut of the post: 44 of its 82 sentences and 5 of its 7
sub-heads were the post's word for word (the review's count; the test's
sentence split counted 38), and the AI line took 60 of the 160 preview
characters, so the hook was cut before "see more". The Article is now new
writing from the post's facts, as lessons for LinkedIn readers: 1 of its 78
sentences is the post's, all 8 sub-heads are new, and it opens with a
109-character hook, then "Written by AI, edited by me." The share text
opens the same way. Rules added, red first on the old Article: 5 copied
sentences at most, no post sub-head, a hook of 140 characters at most and an
AI line of 40 at most right after it. The cover's headline went from 104 px
to 148 px and its byline from 44 to 60 px. Also from the review: a CRLF
headline loses its \r (`headlineOf`), and the PNG title code moved to
`scripts/png-title.mjs`, so the cover script no longer imports from
`tests/`. 48 mutations, each killed by its own test.

## 2026-11-20 — #111: the deploy pulls the newest base image

nginx 1.31.9 (2026-11-19) fixes 10 CVEs, 3 of them major. `deploy.yml` built
with `docker compose build` and no `--pull`, so the runner's cached
`nginx:alpine` and `node:22-alpine` stayed in use, and a fixed base image
reached the site only when the cache happened to miss. The build now has
`--pull` (buildforge-starter#455 did the same with `docker build --pull` in
its template). `up -d` keeps no `--pull`: it starts the image just built.

`tests/workflows.test.mjs` fails when a `docker compose build` line in the
deploy job lacks `--pull` as a flag of its own, and when the job has no build
line at all. Red first on the old line. A second test pins the checker: a
`--pull` on `up` does not count for the build, and `--pull=false` is not
`--pull`. Three mutations of the checker (a prefix match, a substring match,
no build-line filter) were each killed. No compose run and no load on the
host: the proof is the test, and the next deploy's log shows the pull.

From the self-review: the checker now also finds a build written with
global flags (`docker compose -f x build`), `docker-compose` or `sudo`, and
reads a command wrapped with `\` as one line. Red first, then six mutations,
each killed. Two risks stay, named in the PR's Known limits: with `--pull` a
Docker Hub outage at 07:05 fails that day's build (a cached base used to
carry it), and the floating `nginx:alpine` tag can now move on any deploy,
so a new nginx that rejects `nginx.conf` is met only by the health check,
after `up -d` has replaced the container.

Also folded `changes.d/107.md` into AGENTS.md: the LinkedIn Article rules
under "Writing a post", and the prettier call under "Building from a
worktree".

## 2026-11-20 — #82: a post on why ISO 27001 Buddy was built

`src/content/posts/iso-pathfinder-buddy-why-we-built-it.md`, queued for
2027-02-23T07:00:00Z. The issue asked for 2 Feb, one week after the Skredda
post (blog#81). Since then blog#106 moved the queue a week, and 2 Feb and
9 Feb now hold blog#92 and blog#93. Skredda has no post or date yet, so it
can take 16 Feb, the first free week, and this one is a week later.

The story is Stefan's answers on the issue (2026-11-10, and decision 4457):
why he built it, that nothing went wrong, that Lovable's speed surprised
him, and that he learned the standard by having to approve what the AI
built. He answered "later" to when it was built, whether it is still worked
on, and who uses it, so the post says nothing on any of those: no date, no
move off Lovable, no users or plans. A first draft took dates from the app's
own git history; the executive's review cut them, as facts Stefan had not
given. The post names the app ISO 27001 Buddy (the review's call); its slug
keeps the issue's file name.

The post links the Lovable host at its root (the issue's default for
question 5) and `/roadmap` as the deep link. The app also serves at
iso.buildforge.no. Which host the blog should name is for Stefan:
`about.md`, the blog-post skill, the blog#92 post and this one all name the
Lovable host today.

Tests: the post joins `QUEUED` and "a product post links its product
first" in `tests/posts.test.mjs`, and STRATEGY.md's Now step 5. Red first
("no post with slug iso-pathfinder-buddy-why-we-built-it", "Now does not
name blog#82"). A mutation (Lovable's own site as the first link, the date on
16 Feb) failed both tests. A build of the scratch copy, with the post dated
in the past, gave the page and its OG image.

## 2026-11-19: the LinkedIn Article, rewritten as a journey for cold readers (#109)

**What.** `docs/linkedin/building-an-ai-agent-team-article.md` is new
writing, not an edit of blog#107's: four stages (one agent per project with
Stefan in the middle; a lead agent; one reviewer for the team; his part now),
then the pros and the cons, each with what it means for a reader who wants to
try it. The headline is now "From solo work to a team of AI agents: pros and
cons", so the share text and the cover changed with it. On the rebase onto
main, `changes.d/111.md` (blog#111's `--pull`) was folded into `AGENTS.md`
and removed; main had already folded blog#107's.

**Why.** Stefan, card 4421 (decision 4424): the Article must read "with no
prior knowledge or context information about the setup". Board chat
(decision 4425): it should describe a journey and the pros and cons overall,
not single deliveries.

**New rules.** `articleProblems` fails on an in-house word (the issue's list,
plus worktree and the three tool repos' names), a day with its month or an
ISO date, and more than 5 different numbers; `shareProblems` on an in-house
word. RED first: the old Article failed with `31 numbers, not 5 or fewer`, 11
dates and 5 in-house words; the old share text with `an in-house word:
"worker"`. 28 mutations of the new clauses, each killed by its own test, read
from the TAP output. Gate: 146 node tests pass.

**Measured, not tested.** The rules cannot see what a stranger cannot follow,
so each round went to a fresh subagent given only the two texts. 9 rounds
listed 29, 15, 9, 13, 10, 10, 8, 6 and 0 items. The rise in round 4 came
after round 3 answered with more detail; cutting detail (two first-day bugs,
a memory feature, a review median) is what brought it down. The executive's
review then found that the thousands of decisions were credited to the
questions alone, where the post says cards and logged decisions. That line
now names both; rounds 10 to 12 read the changed text and listed 1, 1 and 0
items. A second review asked for the post's subject back (the lead agent put
the decisions in front of Stefan; about 1,220 were his). Rounds 13 to 16
listed 2, 3, 1 and 1 items, each on that line, and the executive chose a
rewording. Round 17 still listed one item on it: decisions already made
cannot be "put in front of" him. That item stands; the lists are in the PR
body.

**The cover.** The new headline wrapped to 4 lines at the script's 148 px,
with "cons" alone on the last. Two shorter headlines were drawn in the
scratchpad copy first; both fit in 3, and the one in use is 52 characters.

## 2026-11-20: the LinkedIn Article says where the agents run (#114)

The agent-team Article said the agents run "on the same small server that
runs my apps". That was true only until 2026-10-08: since then they run on a
small server at Stefan's home, and the live apps stay on the rented one
(Stefan, card 4436). The executive's humanized rewrite (issue comment) went
in as the base, with the line-11 fix. Its "check both servers" holds:
guard.py reads this host and, over SSH, the VPS (agent-orchestrator#481).

Three cold readers, each given only the Article and the share text, were
asked which server each mention means. The first guessed at four, the
second at the overload story, and the third at none. Each mention now names
its server. The agents ran on the rented one "until October". The
stage-one outage (2026-07-07) and the late-September overload were both on
the rented server, before the move. The lead agent checks "the memory and
disk of the home server and the rented one", and the two-agent limit reads
the home server. The share text names no server, and the blog post makes no
claim about where the agents run.

`tests/linkedin.test.mjs` pins it: the Article may not say the agents run on
the apps' server, and must say they run at home since October. A mutation
that drops the home sentence fails it. `changes.d/109.md` was folded into
AGENTS.md's (CLAUDE.md's) "A LinkedIn Article" paragraph.

## 2026-11-20: the Skredda post, from Stefan's answers (#81)

The issue was parked on 2026-11-09 for Stefan's own account: why he built
Skredda and which lesson to tell. He answered on decision 4456: he worked a
lot as a consultant and found the many unstructured ways of bidding with a
CV weird; the post may say so; lesson A (the made-up CV content on Skredda's
first day, and the split that fixed it the same day); and no numbers at all.

The post is dated 2027-02-16, not the issue's 26 Jan: blog#106 moved the
queue a week, and 26 Jan, 2 Feb and 9 Feb now hold blog#75, #92 and #93.
16 Feb was the free week blog#82's entry left for it.

Every claim comes from Stefan's answer, the About page, skredda.no's own
description, or the 2026-08-07 entries of Skredda's private engineering log
(read through `gh api`, nothing copied into this repo). The post has no
digits, no host names, and no names but the author's: the log's sample CV
belongs to a made-up person, and the post calls it "a frontend developer".

The executive sent PR #117 back after a cold read (decision 4424): the post
used "the agent", "the model", "the prompt" and "call" without saying which
was the coding agent and which was Mistral, and "bid", "buyer" and "tender"
before saying what they are. The rewrite introduces the coding agent and
the tender words first, ties each request and the prompt to Mistral and
Skredda, and says why the writer fell back to Norwegian (a Nordic-flavored
prompt, the log's own words; tenders only came into Skredda on 9 Aug, so
the post does not say the prompt was about them). Stefan's card 4497 set
the ending: the post closes with "try Skredda at skredda.no". Because
Skredda is in
closed beta, the line before it says that you ask for access on the front
page, as skredda.no's own "Be om tilgang" button does. Each round went to a
fresh cold reader given only the post's text, until one found nothing it
could not follow; the rounds are in PR #117's body. A second send-back
caught "the writer" and "the split" used before they were explained, and
the test quoting the cut line back into this public repo: the test now
names no part of it.

The voice check the issue asks for is the parked comment's, in the PR body.
`tests/posts.test.mjs` pins the date, the first link to skredda.no, and the
last paragraph's link; a mutation of each failed its own test.

## 2026-11-20: monthly Dependabot updates (#116)

Stefan's card 4454 wants every site to take its package, base-image and
Actions updates once a month, and security fixes at once. The blog had no
`.github/dependabot.yml`. It now has one in the shape of the starter's web
template (stages-v1.1.0, buildforge-starter#458): npm, docker and
github-actions, each `monthly`, each with one `*-minor-and-patch` group, so
the month's routine bumps are one PR per ecosystem and a major stays alone.

What differs from the starter, and why: every entry looks in `/` (one
`package.json`, one `Dockerfile`); no `target-branch`, since the blog has no
staging; no pip entry (no requirements file); and no docker-compose entry,
because `docker-compose.yml` builds the site and runs no image, so there is
no database image whose major to ignore. The npm entry ignores astro 7.2.10
and later: those need `@astrojs/mdx` 8 (blog#83), `tests/packages.test.mjs`
fails on them, and in the month's group astro would turn the whole PR red.

`tests/dependabot.test.mjs` (in `npm test`) reads the config. It fails on an
ecosystem the repo has and the config lacks (or the reverse; a compose file
that runs an `image:` adds docker-compose, a requirements file adds pip), an
entry in a folder without its files, an entry not on `monthly`, an entry
without exactly one group of `*` minor and patch bumps, a PR cap over 10, a
database image in compose without a major ignore, and the astro ignore when
it does not match mdx's major (present while mdx is on 7, gone after). It
also fails when a Dependabot branch can start a job on an org runner: a
workflow with one may run only on `schedule`, `workflow_dispatch`, or a push whose
branch filter leaves out `dependabot/...` (GitHub's glob rules, `!` included).

Red first on a weekly config with no groups (`every entry runs monthly` and
the group test listed npm, docker and github-actions). Ten mutations (an
entry dropped, a wrong folder, a cap of 11, the astro ignore dropped, a group
taking majors, deploy on every branch, a postgres image in compose, and three
breaks of the checkers themselves) were each killed by the test meant for
them.

From the self-review (8 findings, all fixed, each test red first or
mutation-checked, 18 mutations in all, each killed): every entry now has a
7-day cooldown, npm and docker too (the starter has it on Actions only); the
docker entry ignores node 23 and 25, since Dependabot offers the newest major
and those odd ones are never an LTS; the reach check tries one branch
of each shape Dependabot pushes (a bump and a group, for npm, docker and
Actions) and reads GitHub's `?`, `+` and `[...]` as GitHub does; the folder
check covers docker-compose and pip too; the astro check reads mdx's major
from the lockfile, not package.json's spelling of the range; and the comments
say that an `ignore` holds back security updates as well, and that the docker
group stays empty while the tags name a major only.

Stefan's review: the node list first ran 23 to 29, but from 27 on Node ships
one major a year and each one becomes LTS (nodejs.org, "Evolving the Node.js
Release Schedule"), so only 23 and 25 are held; the test now wants 27, 28 and
29 offered (red first: they were missing). And the reach check counted only
`self-hosted`. It now counts the org's runners as the starter's
`ORG_RUNNERS` does: `self-hosted`, `home` and `home-light` as whole labels
(so `homebrew` is none), a `runs-on` group's labels, `${{ inputs.runner }}`,
and a `uses:` job that passes a runner other than GitHub's, calls a local
workflow with a job on an org runner, or calls one in another repo. The
check is now named `no Dependabot branch or PR can start a job on an org
runner`. 26 mutations in all, each killed; one first survived (the passed
runner rule, also caught by reading the callee) and got a case only it
catches.

Not in the repo: vulnerability alerts and Dependabot security updates are
repo settings, turned on with two `gh api -X PUT` calls listed in the PR.

## 2026-11-23 — #133: nginx_rig 1.2.0, shared_checks 1.13.6

**What.** `python3 scripts/shared_checks.py update nginx_rig 1.2.0`, then
`update shared_checks 1.13.6`. `FLOORS` in `tests/shared-checks.test.mjs`
was raised first, to shared_checks 1.13.6 and a new nginx_rig 1.2.0 entry.
It went red against main's pins with `scripts/shared_checks.py is pinned at
1.13.3, below its floor 1.13.6`. `python3 scripts/shared_checks.py` then
says `OK: shared_checks 1.13.6, check_nginx_headers 1.0.0, css_tokens 1.1.0,
nginx_rig 1.2.0, psi 1.2.0`. The red named only shared_checks, because the
loop stops at the first failure. So the nginx_rig floor got its own
mutation: its pin set back to 1.1.1 in a scratch copy failed `no shared part
is pinned below its floor` with `tests/nginx_rig.py is pinned at 1.1.1,
below its floor 1.2.0`.

**What the releases change here.** nginx_rig 1.2.0 moves the config's one
port-only `listen <port>;` to the test port, where 1.1.1 replaced the literal
`listen 80;`. It raises before nginx runs when there are none or two of them.
`nginx.conf` has exactly one, `listen 80;`, so nothing changed for blog. It also
reads nginx's stderr through an `io.TextIOWrapper` (a Semgrep finding on
`Popen(errors=)`, buildforge-starter#433). The README and
`docs/SHARED_PARTS.md` between `shared_checks-v1.13.3` and `-v1.13.6` name
releases of `secret_rules`, `status`, `_pinned`, `test_secrets` and the new
`audit_gate`. blog pins none of those, so no step beyond `update` applies.

**Tests.** `node --test tests/*.test.mjs`: 175 of 175 pass, the same names
as a run on main. `NGINX_RIG=1 python3 -m unittest discover -s tests -p
"test_nginx.py"`: 8 of 8 ran and passed, none skipped, the same names as
main. `npm run build`, then `NGINX_RIG=1 npm run test:pages`: 178 of 178
passed, none skipped (the giscus test, which skips without the rig, ran),
and `--list` gives the same 178 names as main's. After both,
`pgrep -af "[n]ginx_rig|[s]erve-dir"` printed nothing.

**Snag.** The first browser run passed only 10 tests; the rest failed on `Executable doesn't
exist at .../chromium_headless_shell-1243`: the host's cache held only
1254. `PLAYWRIGHT_SKIP_BROWSER_GC=1 playwright install --only-shell
chromium` added 1243 and kept 1254, as CLAUDE.md says.

**Also.** Folded `changes.d/116.md` (Dependabot) into CLAUDE.md's
"Deployment". README's nginx test note named "Ubuntu's nginx 1.24". It now
names the machine's own apt nginx, 1.26.3 on this host.

## 2026-11-24: Dependabot majors in one grouped PR a month (#135)

Twelve single Dependabot PRs were open (blog#119 to #130). Most were majors
(node 26, actions/checkout 7, typescript 7, @astrojs/mdx 8...), which the
blog#116 config left ungrouped, so each came as a PR of its own. Stefan picked
one grouped PR a month (card 4807, plan decision 4812).

`.github/dependabot.yml` now gives each of its three ecosystems a `majors`
group beside the routine one, and both groups carry the same names in every
ecosystem (`minor-and-patch`, `majors`; they were `npm-minor-and-patch` and
so on). Security updates stay ungrouped and come at once. The settings are
exactly the issue's file; the file's comments keep the blog#83 astro note and
the base-image note, and the header no longer says a major comes on its own.

`tests/dependabot.test.mjs` gained three checks (a majors group per entry,
the two group names, no group with `applies-to: security-updates`), each
with a pair test for its helper, and its Dependabot branch shapes follow the
new group names. The first two failed on the old config; the security guard
and each helper were mutation-checked.

The open single PRs are not touched here: after the first monthly run the
executive closes each one a group covers.

## 2026-11-24: the three January posts checked for facts, voice and a cold read (#140)

The 5, 12 and 19 Jan posts (blog#70, #72, #73, merged in PR #71 and #74)
were checked claim by claim against their sources: the Comment Finder repo's
issues #7, #8, #10, #11, #18 and #19, PR #28, `README.md`, `STORE.md` and
`HANDOVER_LOG.md`; ps-db#634 to #654; vedlikeholdsloggen#261, #30, #114,
#115 and `docs/brukere.md`. Their dates already agreed with STRATEGY.md's
Now 3, and the `QUEUED` pins in `tests/posts.test.mjs` already held them.

**Wrong or stale, and fixed.** Comment Finder 1.9.1 never reached the Chrome
Web Store: the store went from 1.8.1 to 1.9.2 on 3 Nov, with the jump
buttons, the desktop fix and desktop replies, so the post's title, its
description and its "the desktop fix has its own issue" ending were wrong
for a 5 Jan reader. The VL post had the website banner from 4 Oct (PR #118
went live on 5 Oct), and read Apple's five-download floor as a per-source
rule ("where Apple starts to show a number at all"), which the 8 Nov
by-source reading contradicts. The split post said `similar.py` "has" 22
lines left (19 now), "2,055 saved answers" (2,052 answers plus 3 other
files) and that no test file "had to change" (their imports didn't). STRATEGY
Now 3 no longer calls the post "Comment Finder 1.9.1".

**Voice.** The three newest live posts (24, 17 and 10 Nov) lean on closing
aphorisms ("Right browser, right language... Wrong part of the page"),
symmetric "not X but Y" lines and in-house words left undefined. The same
habits in the January posts were cut.

**Cold read.** A fresh reader given only each post's text listed 19 to 24
unclear points per post in round 1, nearly all in-house words used without
being explained (the agent, the executive, a marker, views and impressions
used for the same thing). Each post was rewritten for that reader. Rounds 2 to 4 fell to about 10 to 15 points per post, mostly small (a missing year, which limits "both" meant). Two of those rounds caught errors the rewrite itself had brought in, all fixed. No round reached "none": round 4's open points are listed in the PR's Known limits.

`sanitize.py` printed "clean" but loaded 0 block-list words, as in PR #71 and
#74; the posts were checked by hand for names, hosts, keys and private paths.

## 2026-11-26: the month's red Dependabot PRs in one batch, and the share images satori 0.63 broke (#145)

Both npm groups were red at `npm install` (ERESOLVE). The majors PR (#143)
offered TypeScript 7, and `@astrojs/check` 0.9.12 takes `^5 || ^6` only. The
routine PR (#144) offered `@astrojs/markdown-remark` 7.3.9, and astro 7.2.9
(blog#83's pin) wants exactly 7.2.4. One branch takes both PRs and satori's
security PR (#142), with astro moved to `^7.4.13`, since `@astrojs/mdx` 8 lifts
blog#83's cap. npm resolved markdown-remark 7.3.10 and sitemap 3.7.6, both out
on 18 Nov, so the 7-day cooldown holds. Dependabot's astro `ignore` is gone,
as `tests/dependabot.test.mjs` asks once mdx 8 is locked.

**Left out: TypeScript 7.** Its package has no classic JS API (`exports "."`
is only `lib/version.cjs`). `@astrojs/check` (peer `^5 || ^6`) and
`@typescript-eslint/parser` (peer `<6.1.0`) both need that API, so it stays
on 6.0.3. Left unignored, it would turn every month's majors PR red, which
holds back every other major in that group too. So Dependabot now ignores
`typescript >= 7`. A test reads each locked `typescript` peer range (nine
refuse 7.0.2 today, `@volar/*` among them) with a small range reader. It went
red before the ignore went in, and it fails once none refuses, so the ignore
cannot outlive its reason. Its pair tests and its "drop the ignore" branch
were mutation-checked.

**Advisory floors.** `tests/packages.test.mjs` now holds astro at 7.4.7
(GHSA-r3h5-4585-7x3w, medium, the newest astro fix) and satori at 0.33.5
(GHSA-wx4j-mvgx-mqwp, medium). Both went red on main's lockfile (astro
7.2.9, satori 0.26.0) and green on the new one. satori 0.63 brought a new
one: it pins fflate 0.7.3 (GHSA-px8p-9vwx-vf98, moderate, in `unzipSync`;
satori only calls `inflateSync`). An `overrides` entry gives satori fflate
0.7.5, and a floor went red on the nested 0.7.3 first. A second test keeps
the override only while satori's own ask is a vulnerable exact pin, since an
override would force 0.7.5 under a later satori that needs more. `npm audit` then
lists only postcss-selector-parser, which main has too, through the newest
`@tailwindcss/typography`.

**prettier-plugin-astro 1.x** reformatted 20 `.astro` files. The built site
was byte-identical before and after the reformat. Against main's build, each
HTML page differs only in its `generator` meta.

**satori 0.26 → 0.63 broke every share image, with a green build.** satori
0.63 paints and sizes like a browser. The absolute, 0.9-opacity shadow box was
painted over the card, so no ink pixel was left in the card. Boxes grew by
their border (content-box). A `<p>` got 1em of margin, which pushed a title to
y 174 and cut the fourth line of a four-line title. The LinkedIn cover script
has the same layout: its opaque shadow hid the whole headline, and its padded
card grew over the shadow. The fix gives the card `position: relative`, both
boxes `boxSizing: border-box`, and each `<p>` an explicit margin (17 px over a
post title, 32 px between the site title and its description). Each post title
now draws on main's exact pixel rows, and the footer 1 px higher. 0.8 to 3.6%
of pixels still differ, from HarfBuzz word spacing. Shots are in
`docs/plan/mockup/blog-145/`.

`tests/og-image-render.spec.mjs` (in `npm run test:pages`) reads every built
share image: ink in the card, the card's top edge at y 63 (column x 600), and
a post title starting at y 140 or above. The cover is drawn by
`drawCover(headline)` in the new `scripts/linkedin-cover-draw.mjs`.
`tests/linkedin-cover.test.mjs` (in `npm test`) draws one and checks the same
two things at the cover's scale (card top at y 108). Red runs: no ink (both),
the title at y 174, the cover's card at y 46, and a mutation without
`boxSizing` put the OG card at y 59. Both files pass on satori 0.26 too, and
on 0.26 the fixed cover script draws the committed cover byte for byte.

The self-review caught a bug in my first split. It had kept the command line
in the same file behind an `import.meta.url === pathToFileURL(argv[1])`
guard. Node gives `import.meta.url` the real path, so run through a symlink
the script exited 0 without drawing anything. The command line now lives
alone in `scripts/linkedin-cover.mjs` with no guard. A test runs it through a
temporary symlink with no slug and expects its usage error; it went red
(exit 0) before the split.

## 2026-11-26: the five February posts checked for voice, facts and a cold read (#147)

The 26 Jan, 2, 9, 16 and 23 Feb posts (blog#75, #92, #93, #81, #82, merged
in PR #76, #94, #117 and #113) were checked against their issues and PRs.
Their dates already matched STRATEGY.md's Now 5, one a week in its order, and
`QUEUED` in `tests/posts.test.mjs` already pinned each date, `draft: false`
and `featured: false`.

**The ISO app's name and host were stale.** Since Stefan's decision 4458
(iso-pathfinder-buddy#25, #70) the app is ISO 27001 Buddy, live at
`https://iso.buildforge.no`. The Lovable host still answers, with an older
copy titled "ISO 27001 Guide". The 2 Feb post called the app ISO Pathfinder
Buddy and the 23 Feb post ISO 27001 Buddy, and both linked the Lovable copy,
as did `about.md` and the blog-post skill's identity block that new posts copy
their links from. All now use the live name and host. `tests/products.mjs`
holds the product list the About test and a new skill test share, and a
`RETIRED` list (the ISO app's old name and Lovable host, ps·db's old
`ps-db.buildforge.cloud`). A new test fails when a post, a page, a LinkedIn
draft or STRATEGY.md uses one; the self-review added the drafts, which are
pasted as they are. Its first version missed a name wrapped over two lines, which is
how STRATEGY.md and the 2 Feb post held it; a plant showed that, and it now
matches across line breaks.

**Other facts fixed.** The 9 Feb post said "I did the setup steps on both
machines", next to a second app whose run was red for a key never made; it now
names the first app's server and home machine. The 23 Feb title said the app
was built "to learn ISO 27001 myself", where Stefan's answer gave that as the
second of two reasons; it is now "Why I built an ISO 27001 guide with Lovable,
and what it taught me". The 26 Jan post's "that Monday" sat after "27
October", a Tuesday; it now says Monday 26 October.

**Voice.** The 24, 17 and 10 Nov posts close sections on composed lines ("A
written rule was not enough." under a heading that says the same, "'Before
the checkout' had meant...", "Right browser, right language... Wrong part of
the page"), and two of them end on a reflective twist line, not the next
step. The same habits came out of the February posts: the ranked high/medium/
low list and the numbered fixes in the 26 Jan post are prose now, with each
rating word kept; "The day fits the hour", the scanner post's "So the fix
started as..." summing-up and the backups post's "one small job and one hard
question" set-up are cut.

**Cold read.** Fresh readers given only one post each listed 8 to 37 points
in round 1 (Skredda 8, ISO 13, scanner 19, backups 27, Google 37), most of
them in-house words (the agent, the write-up, pinned, shared part), missing
years and a few real jumps. Rounds 2 and 3 told each reader who the post is
for, from STRATEGY.md's Users. Round 2 gave 8 to 25, round 3 gave 10 to 30:
each fresh reader found new points, so the count did not converge, as in
#140. Each round's real gaps were fixed and the post re-read; the points
left are in the PR's Known limits.

## 2026-11-29: the Google-drop post gets its two readings (#149)

The 26 Jan post (blog#75) ended on "Two readings were set" for 11 and 25
November. Both are known now, so that last paragraph is a new section, "What
the two readings showed", in the post's first person and with each number's
date and source.

**Sources.** Every number comes from the issue's list, which cites ps-db#484
(the 11 Nov comment) and ps-db#747. One figure differs between them: #747's
body, read on 13 Nov, gives 303 for 12 Nov; the issue's 402 is a later read
of final data, and the post uses 402. The post says a core update began on
10 Nov, so the return on 11 to 14 Nov may be it, fix 2 or both. #747's hourly
read leans 60/40 to fix 2; the post leaves that out, as one timing cannot
prove it.

**Review snippets.** The 25 Nov reading promised that report. The Search
Console API has none, and URL Inspection gave no review snippet result for
the home page and two game pages, so the post says "not read" and does not
claim 0 valid items.

**Check.** No test pins a post's prose, so the done-when was measured with a
scratch script on the post file: the old promise gone, each reading's number
and date present, no number outside the issue's sources, no claim the drop is
over or that the report shows 0. Red on main (15 problems), green after; a
copy with 457 made 458, "I can't say that it does" made "It shows 0 valid
items" and "not over" made "over" failed on all four.

**Cold read.** Two fresh readers. The first got the last two sections and
found, in the new part, a bar of 100 that no longer had its sentence (it sat
in the cut paragraph), "left the index" for what a noindex starts, and a
25/29 Nov line that read two ways. The second got the new section alone and
found three crawl dates not mapped to their pages, "no review snippet
result" read as "no stars", a "So" that followed from nothing, and an
unclear "took them away". Each was fixed. Their points on the older
sections are in the PR as proposals, not changed here.

**Also in this PR.** `changes.d/147.md` folded into CLAUDE.md's outbound-links
section (the product list in `tests/products.mjs`, the ISO app's live host),
replacing the two near-identical About-test paragraphs. STRATEGY.md's Now
step 4 drops the readings clause for blog#75, as that work is done.

## 2026-11-29: the backups post gets its 26 Nov reading (#151)

The 9 Feb post (blog#93) ended on "The first reading was set for 26
November". The reading is in now, as a new last section, "The first
reading, 20 to 26 November", in the post's first person, with each number's date
and source. The sentence saying when the post was written stays.

**Sources.** Both apps' `db-backup.yml` run lists (`gh run list --limit
40`), read again on 29 Nov, and the first app's archive date
(`gh repo view --json archivedAt`: 2026-11-22T15:19:24Z). Every number
matched the issue. The second app: green scheduled runs every night from 14
to 28 Nov, so 7 of 7. The first app: green every night from 13 to 22 Nov,
so 3 of 3, then retired on purpose. The 7196 bytes and the 0 rows come from
the 22 Nov comments on the shutdown issue. Every scheduled run from 14 to 28
Nov started between 07:01 and 10:51 UTC. The post names neither app and
links no private repo.

**Check.** No test pins a post's prose, so the done-when was measured with a
scratch script on the post file: the old promise gone, each count, date and
source present, no number outside the sources, no private name, path, IP or
em dash, no claim that the backups are proven. Main had 22 problems, the
branch 0. Copies with 7200 bytes, "failures" for "not failures", a "proven"
claim and a private repo name each failed it. `tests/posts.test.mjs` failed
on an em dash put into the post, so its rules read this file.

**Cold read.** Two fresh readers, each given only the post's end. The first
found that 26 vs 29 Nov read two ways, "3 of 3" looked like a moved
denominator, "cycle tracker" read as a bicycle app, "every nightly dump since
12 November" contradicted the 12 Nov proof run, the 0 rows meant the first
app's backups held an empty database and the post did not say so, and the
lesson was said three times. The second found an unexplained red 13 Nov for
the second app, a "so" after the wrong sentence, a "first night" that read
as 14 Nov, and a guess that the NAS gets each dump a night late with nothing
to check it by. Each was fixed. The NAS guess became "I have not checked".

**Build.** The post is dated 9 Feb, so `npm run test:pages` would not open
it. A scratchpad copy gave it a past date, built, and passed `test:pages`
(192 passed, 2 skipped), then got the real date back for `npm test` (193
passed). Prettier passes the post. On this host `npm run format:check` flags
19 `.astro` files no PR touched, in the main checkout too, while CI on main
is green: the host's `node_modules` lags the lockfile.

**Also.** STRATEGY.md's Now step 4 drops its backups clause, as it is done
here.

## 2026-11-30 — #153: nginx_rig 1.2.1, shared_checks 1.13.7

**What.** `python3 scripts/shared_checks.py update shared_checks 1.13.7`,
then `update nginx_rig 1.2.1`. `FLOORS` in `tests/shared-checks.test.mjs`
was raised first, to shared_checks 1.13.7 and nginx_rig 1.2.1. Against
main's pins it went red with `scripts/shared_checks.py is pinned at 1.13.6,
below its floor 1.13.7`. After the updates, `python3 scripts/shared_checks.py`
says `OK: shared_checks 1.13.7, check_nginx_headers 1.0.0, css_tokens 1.1.0,
nginx_rig 1.2.1, psi 1.2.0`. The red named only shared_checks, because the
loop stops at the first failure. So the nginx_rig floor got its own
mutation: with its pin set back to 1.2.0 in a scratch copy, `no shared part
is pinned below its floor` failed with `tests/nginx_rig.py is pinned at
1.2.0, below its floor 1.2.1`.

**What the releases change here.** nginx_rig 1.2.1 (buildforge-starter#480)
closes the stderr wrapper that 1.2.0 left open on every `serve`, which
showed as a `ResourceWarning`. It also finds the port-only `listen` through
nginx's own tokens, so a comment, a quoted string or `fastcgi_listen` no
longer counts. `nginx.conf` has one `listen 80;`, so the move is the same as
before. shared_checks 1.13.7 changes only its version and the adoption
commands in its docstring (`secret_rules` 1.11.0). blog pins no scanner
part, so no step beyond `update` applies. Neither release's notes, at the
tags `nginx_rig-v1.2.1` and `shared_checks-v1.13.7`, name another step.

**Tests.** `npm test`: 193 of 193 pass. `NGINX_RIG=1 python3 -W
error::ResourceWarning -m unittest discover -s tests -p "test_nginx.py"`: 8
of 8 ran and passed, none skipped, with no warning. `npm run build`, then
`NGINX_RIG=1 npm run test:pages`: 190 of 190 passed, none skipped (the
giscus test, which skips without the rig, ran). A scratch copy of main gave
the same names in all three: 193, 8 and 190 (`--list` for Playwright).
After the runs, `pgrep -af "[n]ginx_rig|[s]erve-dir"` printed nothing.

## 2026-12-04 — the page test fails on any third-party request (#158)

**What.** `tests/analytics.spec.mjs` used to read the built files as text and
match `/posthog|phc_/i`, so Plausible, Google Analytics, Cloudflare Web
Analytics or a hand-written beacon all passed. It now also opens each sitemap
page, the 404 page and search with results in Chromium (desktop and 390 px),
scrolls to the end, and fails on a request to any host but the page's own.
`allowedHosts` in `tests/analytics.mjs` names `giscus.app` with its why, and
nothing else. The PostHog name scan stays.

**Evidence.** The fixture test (the built home page with one more `<script>`
from `stats.example`) failed first, against a collector that did not listen:
`Expected substring: "https://stats.example/script.js"`, `Received string:
""`. With the listener, 92 of 92 passed. With `allowedHosts` emptied in a
copy, 16 desktop tests failed, the 16 post pages, which are the pages that
load giscus. So the listener sees the real request, and the allow list is the
only thing that lets it pass. Today no page asks any other host.

**Limit.** Every off-site request is aborted, so giscus's iframe never loads in
the check, and the hosts giscus itself calls (GitHub) are not checked.

## 2026-12-04: #159: a post on the free guard pack, with one link to the Kit

"Claude Code hooks that stop an AI agent from breaking production"
(`src/content/posts/claude-code-hooks-stop-agent-breaking-production.md`).
Stefan's decision 5760 puts the Kit's posts on our own channels, since HN
and dev.to ban AI-written posts. The post is about the guard pack
(github.com/buildforge-cloud/buildforge-guards, public since 2 Dec) and
links https://buildforge.cloud/kit once, as information.

The decisions the post and the tests do not say:

- **Dated 4 Dec, live at the merge, outside `QUEUED`** (Assumed question 1
  on the issue). The post names the Kit's 14-day test, which ends on
  16 Dec, and every Tuesday to 23 Feb is taken. A queued date after 23 Feb
  would publish a finished test; 15 Dec would move eleven other posts.
- **The spine is the guard's two kinds of mistake**: it missed the command
  (on a later line, after an allowed one, after `if`), and one fix refused
  `docker start`, which a restore needs. The 7 Jul outage and the 22 Sep
  lockout (a renamed folder, exit code 2, every command refused) open it.
  The 24 Nov post already told the outage, so this one only links it.
- **Sources**, all read on 4 Dec: the live /kit page (price, the three
  parts, not built, 50 in 14 days), the guard pack's README, its four guard
  pages and its engineering log, its 30 Nov commits and the review on its
  PR #6 (the `docker start` refusal came from the task's own text), the
  host's ops notes (the outage, the rename, the hook in every session since
  25 Sep), and profile-homepage's `docs/kit-test.md` (day 14 is 16 Dec).
  profile-homepage's `docs/kit-posts.md` was material, not text.
- **Buildforge, with a small f** (Stefan, 2026-11-18, named in the
  executive's review): the first draft wrote BuildForge, as the /kit page
  and the About page do, and the review sent it back. A test now holds this
  post to Buildforge; the older pages are left as they are. The surname
  rule is separate: "Buildforge Gulbrandsen" is in `RETIRED`
  (`tests/products.mjs`), so every post, page, LinkedIn draft and
  STRATEGY.md is checked for it, in any case and across a line wrap.
- **Who merges**: push_guard's page says "a person merges it", and the
  24 Nov post says a reviewing session merges. The post says both: the
  guard keeps the agent that wrote a change from merging it, and in this
  setup a second session merges with agent-orchestrator's `merge.py`,
  which checks its gate (verify.py on the current base, Stefan's yes for
  a `ui` PR) and then runs `gh pr merge` itself. A hook does not see a
  merge a script runs, and push_guard's page lists that under "It does
  not catch everything", so the post says the script decides.
- **Fails open**: the guard catches its own errors and allows the command
  (compose_guard's page, "Fails open"); `|| true` covers only a guard that
  cannot start, where `python3` exits 2 on a missing file. The draft said
  `|| true` also covered an error inside the guard, and the review's cold
  reader asked what a crash did before it.
- **The private-repo rule names the public repos.** `PUBLIC_REPOS` in
  `tests/posts.test.mjs` is `blog` and `buildforge-guards`; a pair test
  keeps `buildforge-guards-x`, `ps-db` and a `Hysas/` repo refused. The
  check now reads a post's title and description too (they go out in RSS
  and the share card), and drops a sentence's full stop and a clone URL's
  `.git` before it looks a repo up. Two tests hold the post to one /kit
  link (title, description and body; `/kit-faq` is another page) and a
  link to the pack.
- **Cold read**: a fresh reader per round, given only the title,
  description and body; each point was explained at first use or cut. The
  rounds and their lists are in the PR.
- The blog-post skill now names the guard pack and the /kit page as
  linkable. `changes.d/153.md` is folded into CLAUDE.md.

## 2026-12-05 — Done post steps leave STRATEGY.md's Now (#162)

**What.** Four of Now's five steps were posts already written and merged
with their dates. STANDING YES kept offering them as open work: 22 times in
7 days. They leave Now, and step 4 stays as the only step, renumbered 1:

- Now 1, 24 Nov to 8 Dec: blog#104, blog#58, blog#59.
- Now 2, 15 to 29 Dec: blog#60, blog#68, blog#69.
- Now 3, 5 to 19 Jan: blog#70, blog#72, blog#73.
- Now 5, 26 Jan to 23 Feb: blog#75, blog#92, blog#93, blog#81, blog#82.
- Stays: Vedlikeholdsloggen 1.3's 1 Dec reading in the 17-downloads post
  (blog#156). It now names blog#156, not "blog#73's post".

**The test turned round.** `tests/posts.test.mjs` asked that Now's steps
name every queued post's issue (blog#75), so the issue's change alone failed
`npm test`. It now asks the opposite: Now names no issue in `QUEUED`. Before
the STRATEGY.md edit it failed listing all 14 issues, blog#73 among them
(from step 4's old wording). A pair test pins how an issue is read:
`blog#59` and `blog#59's` name blog#59, and `blog#590` does not. Removing
that `(?!\d)` failed only the pair test. This was Assumed question 1 on the
issue: Stefan may pick deleting the test instead, or keeping blog#75's rule.

`QUEUED` still pins each post's date. blog#104 and blog#58 are live and stay
in it: a live post may leave the list but need not.

## 2026-12-07: shared_checks 1.16.0 (#164)

blog pinned shared_checks 1.13.7; the starter had released 1.14.0, 1.14.1,
1.14.2, 1.15.0 and 1.16.0 since. `python3 scripts/shared_checks.py update
shared_checks 1.16.0` took the newest, and `python3 scripts/shared_checks.py`
says OK for all five pins. The floor in `tests/shared-checks.test.mjs` went to
1.16.0 first and failed ("scripts/shared_checks.py is pinned at 1.13.7, below
its floor 1.16.0"), then passed after the update.

Each release's README section at its `shared_checks-v<version>` tag was read.
Their steps beyond `update` are for the secret scanner, `test_secrets`,
`runner_hygiene` and `compose_guard`; blog pins none of those, so no workflow
or other file changed. No part flagged a file the old version passed.

The same PR folds `changes.d/162.md` (the Now rule turned round) into
AGENTS.md.

## 2026-12-11: the ESRB ratings post, and the queue a week later (#167)

The post is ps·db's approved ratings article, checked against the blog's
voice and rewritten in wording only: `## ` sub-heads where it had bold
run-in labels, plain lead sentences where it had italic ones, the table
kept, "ps·db" as the blog writes it, and an AI line on top. Every number,
game name and the three ps-db.cloud links are as approved. It is dated
2026-12-15 07:00 UTC, the first free week, so the 11 queued posts after it
each moved 7 days later (the last, the ISO 27001 Buddy post, to 2 Mar 2027).

Tests first: `QUEUED` took the new post and the new dates and failed on the
missing post, then on `copied-text-rebuilt-in-our-own-words` still at 15 Dec.
The post joined the "AI in its first three lines" and "links its product
first" lists, and `REQUIRED` in `tests/linkedin.test.mjs` took its draft.
Each pin was broken by hand in a scratch copy and failed on its own assert:
the AI line removed, the first link sent to another host, the draft's URL
line dropped.

The three links answered 200 on 2026-12-11. ps·db's game page is drawn in
the browser, so its plain HTML has no "Grand Theft Auto VI age rating"; a
headless render found it, in capitals from CSS (`innerText` applies
`text-transform`, so a case-sensitive check says it is missing).

The cold read took fresh readers until one listed nothing; the lists are in
the PR. One fix needed a fact the approved text left vague ("or only
Violent References"): ps-db's public API, read the same way as the
approved command, gave 2 such Teen games, so the post says "some" and adds
no number. The same read still gave 90 games and 27 Teen. The same PR folds `changes.d/164.md` (shared_checks' 1.16.0 floor)
into AGENTS.md.

## 2026-12-12: a lasting /recall page for the game (#169)

`/recall` is the blog's one page on Recall, the free incremental game on
itch.io. It is `src/content/pages/recall.mdx` shown by `src/pages/recall.astro`,
a copy of the About route, so the layout, menu and footer are as they were;
the page is found through the sitemap. The cover and screenshots 1, 3 and 4
are copied from recall's `docs/itch/` into `src/assets/recall/`. The page is
MDX only so that each phone screenshot can be drawn 300 px wide with
`astro:assets`' `Image` (a Markdown image fills the column, about 1,500 px
tall). The cover's source is 630 px wide, so on a phone it is a little soft.

The text is the itch.io page text rewritten in the blog's voice: what the
game is first, the in-game opening line after it, short sentences, and no
in-game words a cold reader cannot follow (index, tier, layers, Law). The
live itch.io page (read 2026-12-12) still said "three layers" where recall's
README says fourteen, so the page names no layer count.

Tests first: `tests/recall-page.spec.mjs` (in `npm run test:pages`) failed
with "/recall/ does not answer 200" before the page existed. It checks the
title and description, the itch.io link exactly twice (above the first
heading and below the last picture), 4 pictures that load with alt text, no
form or field, no menu or footer link, and the sitemap and robots.txt. Each
check was broken once in the built HTML and failed on its own: 14 mutants,
each caught by the test it was meant for. Reach is read by hand in Search
Console for the /recall/ URL; there is no baseline yet.

The same PR folds `changes.d/167.md` (the ISO post's slug line, written
without a date) into AGENTS.md.

## 2026-12-12: a post on Recall, the blog's first with pictures (#170)

The post says what Recall is (a free idle game on itch.io whose player is an
AI with a memory cap), how Think, Save, Merge and Rotate work, and the two
places its numbers went wrong: a tap that stopped mattering (Closer
attention), and the wall at the seventh tier (the garden). Its facts come
from recall's `docs/design.md` and `docs/itch/README.md`, read at recall's
main on 2026-12-12. It is queued for 9 Mar 2027 07:00 UTC, the first free
week after the ISO post, and links the blog's `/recall/` page (blog#169)
once. STRATEGY.md's Goal and Users name Recall.

It is an `.mdx` file, as the first post with pictures: three of recall's
itch.io screenshots in `src/assets/recall/`, the same bytes at the same path
as blog#169's `/recall/` page (PR #171), so the repo keeps one copy whichever
merges first. Each goes through `astro:assets`' `<Image>` at 390 px with a
2x source. A Markdown image shows at the file's own 780 px, two screens tall
on a desktop. The theme already centres, borders and zooms a post's
pictures, so no style changed.

It took 11 cold reads, each by a fresh agent given only the text. Rounds 1
to 10 also listed any sentence read twice, and found 22, 22, 21, 6, 12, 10,
10, 6, 5 and 7 points: each fix of a game rule turned up the next one down,
and every round still said rightly what the game is. Each point was checked
against recall's design doc before the fix, which caught three wrong claims
in the draft (what a rotation resets, where the picture's x1.05 comes from,
and whose script found the wall). Round 11 asked AGENTS.md's question only.

Tests first, in `tests/posts.test.mjs`: the `QUEUED` line, the post's first
link (exactly `https://hysas.itch.io/recall`), one `/recall/` link, 3
pictures, and alt text on every post picture, each failing on the missing
post. The "AI in the first three lines" check now skips an MDX import line;
it failed on a fixture with four imports above the AI line, and a wrapped
line of text that starts with "import" still counts. 11 hand mutations in a
scratch copy each failed the test meant for them.

The code review found one claim the cold reads had missed: the draft said
the rating ask tracked "nothing", two sentences after saying itch.io counts
the page's visitors. A new test fails when a post that links Recall's
itch.io page says "nothing is collected" or "nothing is tracked"; it failed
on that draft, and three mutations of its pattern each failed its pair
test. The sentence now says the ask itself sends nothing.

The live itch.io page did not match the README in three places on
2026-12-12: it still says "three layers", it has a "Support This Game"
donate button while its text says "no payments", and its AI disclosure
reads "AI Assisted", not "AI Generated". So the post names no layer count,
no "no payments" and no tag. The same PR folds `changes.d/167.md` (the ISO
post's slug line, no date) into AGENTS.md.

## 2026-12-14: shared_checks 1.16.4 (#173)

blog pinned shared_checks 1.16.0; the starter had released 1.16.1, 1.16.2,
1.16.3 and 1.16.4 since. The floor in `tests/shared-checks.test.mjs` went to
1.16.4 first and failed ("scripts/shared_checks.py is pinned at 1.16.0, below
its floor 1.16.4"). `python3 scripts/shared_checks.py update shared_checks
1.16.4` then took the newest, `python3 scripts/shared_checks.py` says OK for
all five pins, and the floor test passes.

The starter's README at each `shared_checks-v1.16.x` tag differs from
1.16.0's in two rows only: the newer `test_secrets`, `stages` and
`test_init_script` versions for a project that pins `test_secrets`, and a
`compose_guard` re-pin for a lock that holds one. blog pins neither, so no
workflow or other file changed. No part flagged a file the old version
passed.

The same PR folds `changes.d/169.md` (the `/recall/` page) and
`changes.d/170.md` (posts with pictures as MDX, and Recall's links) into
AGENTS.md.

## 2026-12-14: shared_checks 1.16.5 (#175)

blog pinned shared_checks 1.16.4, and the starter has released 1.16.5 since
(buildforge-starter#611). The new version refuses a `--source` with a
`--from` that does not match the lock's. The floor in
`tests/shared-checks.test.mjs` was raised to 1.16.5 first, and the test
failed ("scripts/shared_checks.py is pinned at 1.16.4, below its floor
1.16.5"). Then `python3 scripts/shared_checks.py update shared_checks 1.16.5`
took the new version. `python3 scripts/shared_checks.py` says OK for all five
pins, and the floor test passes.

The starter's README at `shared_checks-v1.16.5` names 1.16.5 only in the
"newest scanner" row. The steps after `update` in that row are for
`compose_guard` and the secrets parts, and blog pins none of them, so
nothing else changed. The PR also folds `changes.d/173.md` into AGENTS.md.

## 2026-12-15: the 17-downloads post gets its reading (#156)

The post set a reading for 1 December: did Vedlikeholdsloggen 1.3's new
subtitle and keyword double Unique Impressions from App Store search per day?
It was read on 15 December, and the answer is no. The post's last section now
gives it.

- 18 Sep to 30 Oct: about 54 in 43 days (50 to 58), about 1.3 a day.
- 1 to 30 Nov: about 21 in 30 days from the chart, 18 from Apple's API, so
  0.6 to 0.7 a day.
- App Store browse, 2 to 15 Nov (the editors' window): 1 device, on 2 Nov.

All from App Store Connect, as posted on the issue. The Sources screen shows
a daily average only, rounded to 1, so the chart was read day by day and
added up. Apple's API keeps 35 days, so it could check November but not the
first period: read a baseline in the same month it is for.

Three lines of jargon in the post ("the funnel", "converted", "names the
number") are now plain words. Not changed, as it is outside the issue's
files: `split-a-large-file-in-five-safe-steps` says "the executive's first
look", which a cold reader cannot follow.

Tests first, in `tests/posts.test.mjs`: the last section has the reading
date, both ranges and "did not double", and the post does not end on a
reading still to come. Both failed on the old text.

STRATEGY.md's Now step 1 was this reading. It leaves Now in the same PR, as
blog#162 did with done steps, so Now says "None yet". The PR also folds
`changes.d/175.md` (the shared_checks 1.16.5 floor) into AGENTS.md.

## 2026-12-16: the LinkedIn rules leave AGENTS.md (#178)

`AGENTS.md` was 41,645 bytes, over the 40,000 limit (doc_bytes). The rules for
LinkedIn drafts, Articles and covers moved word for word to
`docs/linkedin-drafts.md`, and a three-line pointer took their place.
`AGENTS.md` is now 38,045 bytes. A session needs those rules only when it
writes a draft, and the tests hold most of them.

The doc is beside `docs/linkedin/`, not in it: `tests/linkedin.test.mjs` and
`tests/posts.test.mjs` read every `.md` in that folder as a draft.

A script checked the move: failed before it (41,645 bytes, no doc, no
pointer), passed after it, with the old text whole in the new doc and nothing
else in `AGENTS.md` changed.

If `AGENTS.md` nears the limit again, the next part to move is "Shared parts
(blog#19)" in its Deployment section.

## 2026-12-18: the guard post says the Kit test has ended (#180)

The Buildforge Kit's 14-day test ended with 0 sign-ups of the 50 it needed,
and Stefan stopped it (card 6654). profile-homepage#156 takes its page down,
with a 301 to the front page. The guard pack post still called the test open
and linked that page.

- The post's last section is now "The kit nobody signed up for": what the Kit
  was meant to be, that nobody signed up, and that the guard pack stays free.
  The price, the three parts and the plan to e-mail each address are cut:
  with no address there is nobody to write to.
- It has an `_Update, 18 December 2026: ..._` first paragraph (blog#52's
  form, with the day, as the post is from the same month). blog#52 says not to
  rewrite the old body; blog#180 asked for this section to be rewritten.
- `pubDatetime` is unchanged and there is no `modDatetime`:
  `getSortedPosts.ts` sorts on it, so it would move the post up the list.
- The blog-post skill no longer names the Kit's page as one to link.

Tests first, in `tests/posts.test.mjs`. "Links the Kit's page exactly once"
became "nothing links it", over every post, page, LinkedIn draft, STRATEGY.md
and the skill. New: the last section says the test has ended and links the
pack, and the post keeps its date.

## 2026-12-21: shared_checks 1.16.6 (#182)

blog pinned shared_checks 1.16.5, and the starter has released 1.16.6 since
(buildforge-starter#616). The new version moves the code behind its `release`
command to a part of its own, `pin_release`, which only the starter runs. The
floor in `tests/shared-checks.test.mjs` was raised to 1.16.6 first, and the
test failed ("scripts/shared_checks.py is pinned at 1.16.5, below its floor
1.16.6"). Then `python3 scripts/shared_checks.py update shared_checks 1.16.6`
took the new version. `python3 scripts/shared_checks.py` says OK for all five
pins, and the floor test passes.

The starter's README at `shared_checks-v1.16.6` asks a repo to take
`pin_release` only where it pins `test_secrets`. blog does not, so nothing
else changed. The PR also folds `changes.d/180.md` (a post about a dated
event, and the Kit's page) into AGENTS.md.

## 2026-12-21: the ESRB LinkedIn text opens with why ps·db was built (#184)

The first text only counted age ratings, and Stefan's LinkedIn network
(architects, consultants, IT leaders) would read that as a hobby. He picked a
rewrite (decision 6852). `docs/linkedin/what-the-esrb-says-about-the-newest-ps5-games.md`
now opens with his own reason: ps·db was a test of what AI can do with a small
problem he had as an avid gamer. Then the build, then the count in three
short lines. The hashtags are for that network, not for gamers. The blog post is
unchanged.

- The issue also says he struggled with what games are rated. He did not say
  so himself, so the text names only finding games worth playing, which
  ps·db's own About page gives as its reason too.
- Cut from the old text: how a game gets into ps·db, the two databases' names
  and the PEGI example. The blog post holds them.
- A script outside the repo checked the issue's list, and failed on the old
  text first. `npm test` holds the standing rules for a draft. A fresh reader
  with only the text listed what it could not follow; the lists are in the PR.

The PR also folds `changes.d/182.md` (the shared_checks floor) into AGENTS.md.

## 2026-12-21: a brief and a "why should the reader care?" gate (#186)

Stefan rejected the ESRB LinkedIn text (#184) after it had passed every check
(decision 6869). The checks asked how a line sounds and whether a word is
clear. None asked why the reader should care, and the skill never asked who
the reader is.

- The blog-post skill has a step 0, a six-line brief before any draft: channel
  and angle, reader, what they care about, the one point, what they think or
  do after, facts kept and cut. The point wins over an issue's fact list.
- After the draft, each paragraph is asked "why does this reader care?", and
  one with no answer is cut (step 6). The cold read (step 7) asks a fresh
  reader the same, without telling it the point. A missing answer is a
  send-back. `docs/linkedin-drafts.md` has the same cold read.
- The skill's identity and STRATEGY.md's Users name the LinkedIn network, in
  Stefan's words. A post and a LinkedIn text start from his professional side;
  product marketing does not.
- A LinkedIn draft was tied to one post by its file name and last line. Now it
  has a name of its own and links any published post, a listed product or
  nothing. A second link in its body fails, which no check saw before.
- The rejected text is the skill's before and after. Two fresh readers tried
  it. One got only that section and the text, and cut both ESRB paragraphs.
  One got only the text, as an architect, and had "no answer" for the same two.

The tests hold that the rules are in the skill, not that a writer follows
them: the brief and each reader's answers in the PR body show that. The text
itself is rewritten in #187.

## 2026-12-21: a LinkedIn text on how ps·db was built, for architects (#187)

The ESRB text was rejected (decision 6869), so this is a new text with its own
brief, `docs/linkedin/ps-db-built-with-ai-agents.md`. Its point: when AI agents
write the code, the architect's job is to name every user of the system, human
or not, and what must be proven for each. ps·db is the example, named once. The
story is a published one: every browser test passed while Google did not know
297 of 300 sampled pages, because the crawler's version of a game page linked
to no other game.

- A first version opened with the 297 pages. The review sent it back: Stefan
  asked for how ps·db was built first, then the finding (card 6852).
- The checking agent came in late September, after the Google miss. The text
  gives the date, or it reads as if that agent missed the links.
- Counts of merged changes and commits were cut: none of them serves the point.
  The brief, each claim's source and every cold read are in the PR body.
- The text does not say that everything that goes live waits for Stefan's yes,
  though the agent-team post did in November. ps·db's weekly data now goes live
  by itself, unless a hold rule stops it (its README).
- It stops at the links being added in September. A line on the 168 pages still
  unknown in mid-October was cut: two readers could not tell what 168 was out
  of, and one took it to mean the fix had failed. Why they were unknown is not
  proven.
- `REQUIRED` in `tests/linkedin.test.mjs` names the new file.

The PR also folds `changes.d/186.md` (the brief, and a draft's one link) into
AGENTS.md.

## 2026-12-21: the ps·db LinkedIn text drops "no longer read the code" (#190)

Both test readers of blog#187's text took "and I no longer read the code" as a
flex or as giving up control. Stefan chose to cut it (decision 6886). The
sentence now ends at "checks each change against its task", and the rest of
the text is unchanged.

- A test in `tests/linkedin.test.mjs` fails if the words come back, across a
  line wrap too, or if the reviewer-agent sentence or the one after it changes.
- The draft has no word count line, so there was none to update.

## 2026-12-23: the deploy tells IndexNow about each new post (#194)

The blog sent no signal to a search engine when a post went live; it waited
for a crawl. For ps·db, Bing, DuckDuckGo and Brave brought 57% of visitors in
late November, and ps·db already tells Bing about new pages the same day with
IndexNow (Stefan 7009). The blog now does the same for each new post.

- `scripts/indexnow.mjs` reads `src/content/posts/`, takes each post that is
  not a draft, has a slug, is at most 24 hours old, and is dated less than 15
  minutes ahead, and POSTs those URLs to `https://api.indexnow.org/IndexNow`.
  With none it prints "no new post today" and sends nothing.
- The key is `public/indexnow-key.txt`, 32 hex characters with no newline,
  public by design. The body's `keyLocation` is
  `https://blog.buildforge.cloud/indexnow-key.txt`.
- `deploy.yml` runs it as the last step, after the health check, with
  `timeout-minutes: 2` and `continue-on-error: true`. No new trigger, job or
  secret. The script exits 0 on any failure and prints it as one
  `::warning::` line, so a failed ping shows on the run's page but leaves the
  deploy green. `continue-on-error` covers a hang past the bound or a runner
  with no `node`.
- The runner has no `node_modules`, so the script imports only `node:`
  built-ins and reads the three front matter fields itself. A test checks
  that reader against the `yaml` package on every real post, and another
  fails if the script imports a package.
- The 15 minutes are the build's own rule (`scheduledPostMargin`, which
  `postFilter.ts` uses), so the deploy that first shows a post also pings it.
  The issue said "not in the future"; the code review found that a post dated
  07:10 would then wait a day, and be lost if that run started late. This was
  posted on the issue as question 1, option A taken. A test reads the margin
  from `astro-paper.config.ts`, so the two cannot drift apart.
- A post in a subfolder is pinged only when each folder name is one the site's
  slugify leaves as it is (lowercase letters and digits, single dashes). Any
  other folder gives no ping, because the script has no slugify. No post sits
  in a subfolder today.
- Tests: `tests/indexnow.test.mjs` (23, fake `fetch`, no real request) and
  three in `tests/workflows.test.mjs`. Each was seen red, and 19 mutations of
  the script and `deploy.yml` were each caught.

How it is measured: on a post's day the deploy log shows
`IndexNow answered 200` or `202`. After 7 days, Bing Webmaster Tools should
list the post under submitted URLs, if the blog has a property there (this
worker could not check). Search Console clicks and impressions are read 28
days after the first pinged post.

## 2026-12-23: a post on IndexNow, with ps·db's visitors before and after (#193)

The post is for a developer whose small site lost Google (Stefan 7009). It
says what IndexNow is, what ps·db set up (the key file, one ping a week), what
the reply codes mean, and what the visitor count did. It is queued for 16 Mar
2027 07:00 UTC, the first free week after the Recall post, and links the
Google-drop post, which goes live on 2 Feb.

**The result is "no rise yet", and the post says so in its second paragraph.**
Engaged visitors a week from Bing and DuckDuckGo were 23, 32, 34, 25, 27 and 27
in the six weeks before, 25 in the week of the first ping (1 Dec), then 19 and
22. The numbers are the issue's, read on 19 Dec from ps·db's own analytics, and
the last week is from the executive's comment of 23 Dec. The post names what
limits the reading: one ping a week, small numbers, and other changes to the
site in the same weeks. It does not blame the pings for the dip either.

**Checked against the sources, not the issue alone** (23 Dec): Google and Brave
are not among the engines in IndexNow's FAQ; DuckDuckGo says it "largely"
sources its links from Bing; Bing says IndexNow does not guarantee that a page
is crawled or indexed; the FAQ says it is not meant for changes made before the
setup. The six reply codes are the documentation's own list.

**Left out:** Google's visitors a week. IndexNow does not reach Google, and the
20 in the week of 9 Nov needs the story the Google-drop post tells. Also left
out: which code ps·db's own pings got, as the issue does not say.

**Cold reads:** four, each by a fresh agent given only the text. Round 1 read
"no more people come from Bing than before" as "people stopped coming from
Bing", which was the main result. The PR body has each round's lists.

Tests: the post joins `QUEUED`, "links its product first" and "AI in the first
three lines" in `tests/posts.test.mjs`. Against a stub with a wrong date, `draft:
true`, another first link and no AI line, each failed on its own value. The
same PR folds `changes.d/194.md` (the deploy's IndexNow step) into AGENTS.md.

## 2026-12-28: shared_checks 1.16.7 (#198)

blog pinned shared_checks 1.16.6, and the starter has released 1.16.7 since
(buildforge-starter#631). In this part only version numbers change: its own,
and the `secret_rules` 1.12.0 and `check_secrets` 2.6.0 that its adopt note
names. The scanner fixes of buildforge-starter#625 are in those two parts,
which blog does not pin, so blog's checks behave as before.

The floor in `tests/shared-checks.test.mjs` was raised to 1.16.7 first, and the
test failed ("scripts/shared_checks.py is pinned at 1.16.6, below its floor
1.16.7"). Then `python3 scripts/shared_checks.py update shared_checks 1.16.7`
took the new version. `python3 scripts/shared_checks.py` says OK for all five
pins, and the floor test passes.

The starter's README at `shared_checks-v1.16.7` names no step beyond `update`
for a repo that pins none of the scanner's parts.

## 2026-12-28 — domutils 4.1.2, by an override (#200)

**What.** The weekly security check named two high advisories in domutils,
GHSA-42h4-gpjh-8xhf (`removeSubsets()`) and GHSA-67qx-9g9r-35qr (`getFeed()`),
both fixed in 4.1.0. The one locked copy was 3.2.2, reached by astro, svgo
4.1.0 and css-select 6.0.0. css-select 6 asks for `^3.2.2` and no 3.x has the
fix; svgo 4.1.0 is the newest and asks for css-select `^6.0.0`. So
`package.json` overrides domutils under css-select to 4.1.2. The lockfile
moves dom-serializer to 3.2.0 with it, and nests domhandler 6 and
domelementtype 3 under both. Nothing else in it changed.

**Why not css-select 7.** It asks for domutils `^4.0.2`, but forcing it under
svgo would move a second package past the range its parent allows.

**Measured.** Two copies of the repo, main's lockfile and this one, each
installed and built on this host: `diff -rq` finds no difference between the
two `dist/` folders. The build runs svgo (`svgOptimizer` in `astro.config.ts`),
which loads css-select and so domutils. svgo passes css-select its own adapter,
so domutils' functions are only the unused default there.

**Tests.** `tests/packages.test.mjs` has domutils in `ADVISORIES`, and failed on
3.2.2 first. A second test holds the override to its reason: it fails when the
override is missing while css-select 6 is locked, and when it stays after
css-select asks for `^4.0.2`.

## 2026-12-30: the shared parts' rules leave AGENTS.md (#202)

`AGENTS.md` was 40,138 bytes, over the 40,000 limit (doc_bytes). "Shared parts
(blog#19)", the part the blog#178 entry named as the next to move, went word
for word to `docs/shared-parts.md`. A short paragraph took its place: which
files are pinned, that none is edited here, and when to read the doc.
`AGENTS.md` is now 38,046 bytes, with `changes.d/200.md` (the domutils
override) folded in.

A script checked the move: failed before it (40,138 bytes, no doc, no
pointer), passed after it, with the old text whole in the new doc and every
other paragraph of `AGENTS.md` still there, in order. No test in the repo holds
the limit: the executive's arch sweep measures it.

If `AGENTS.md` nears the limit again, the next part to move is "Dependabot
(blog#116)" in its Deployment section, with "astro and `@astrojs/mdx` move
together" from Development: both are read only when a dependency changes.
