---
name: blog-post
description: Helps write posts for Stefan's dev-journey blog (blog.buildforge.cloud) — turns a rough idea into a Gemini research prompt grounded in the blog's real identity, then turns Gemini's research back into an actual post file under src/content/posts/. Use when asked to write a blog post, brainstorm a post idea, turn a project incident/session into a post, or "help me research a post." Also use before writing a LinkedIn text about a project, because its brief (step 0) and reader checks (steps 6 and 7) apply there too.
---

# Blog Post

This blog gets BuildForge's products seen, and it is Stefan's record of building
them (mostly with AI agents doing the actual implementation). Every step below
protects the identity block. Without it a post drifts into generic content
marketing, which is the default failure of AI-assisted writing and of research
tools like Gemini when they are not anchored first.

## The blog's identity: treat this as fixed, don't re-derive it per post

Set by Stefan in decision 1245 (2026-10-12) and written in here by blog#53. The
format rules come from blog#30. If a line further down disagrees, this block wins.

- **Why it exists**: the main job is to get BuildForge's products seen:
  [ps·db](https://ps-db.cloud),
  [Vedlikeholdsloggen](https://vedlikeholdsloggen.buildforge.no/),
  [Skredda](https://skredda.no) and
  [ISO 27001 Buddy](https://iso.buildforge.no/roadmap).
  A post does that by being worth reading, not by pitching. The blog is also
  Stefan's record of building apps with AI agents, with the wrong turns left in.
- **What "doing this well" means**: a person who searched for the problem finds
  the post, reads it to the end, and sees the product it is about. The post is
  also still worth rereading years from now. Both come from the same thing: *why*
  a decision was made, and the wrong turns on the way. A flat list of "did X, then
  did Y" fails both.
- **Audience of a post**: people who search for the problem it is about. Most are
  developers: one who wants a small site in Google, one who uses coding agents,
  one who fights a GitHub Actions setting. Some are users of the products. Not
  written *for* recruiters or *for* a subreddit. `strategy/STRATEGY.md` "Users"
  keeps the current list.
- **Audience of a LinkedIn text**: Stefan's LinkedIn network, architects, IT leads
  and consultants who know him only from his work as an architect. Their question
  is what building with AI agents means for how systems are designed and built. A
  side project is told through his field, never as a product pitch. Stefan
  (21 Dec 2026): "My linkedin network know only my professional backgrund so the
  spin on the article must relate to my background not marketing ps-db as a tool".
- **Angle**: it follows from where the text goes and what it is for. A post on
  this blog and a LinkedIn text both start from Stefan's professional side: how
  the thing was built, what he decided, what he learned. A post still gets the
  products seen the way "Why it exists" says, by being worth reading, not by
  pitching. Text with the one job of marketing a product (a product site, a store
  page, outreach) leads with what the product does for its users. Stefan
  (21 Dec 2026): "not everything I post need to start from my professional side,
  Linkedin posts and the buildforge.cloud blog yes, but if im writing for
  marketing with the sole purpose of highlighting the pros of the product then of
  course it needs another spin on things."
- **Throughline**: a mix of learning journey and experimentation. There is no
  fixed narrative arc ("becoming a developer," "building a startup") to keep
  consistent. Posts can be about very different things, as long as they are
  honest about what actually happened. Don't serialize posts as numbered parts
  ("Project X: Part 3"). Use tags instead, so a stalled project creates no
  pressure to "finish the series."
- **Voice**: personal journal style. First person, informal, reflective. Short
  plain sentences. It must read as a person wrote it, not as a writeup for a
  reader who needs onboarding.
- **What a reader should walk away with**: what the work was actually like, what
  I now think that I didn't think before, and where the product is. Not persuaded,
  not taught a skill step by step. "Informed" is a byproduct, not the target.
  Aiming at it directly quietly turns a post into a report, because it gives every
  true fact a claim to be included (see "Structural tells" below).
- **How a post gets seen** (blog#30):
  - A `title` in the words a searcher types, such as the product and the result.
    The `description` names the product and the problem.
  - The product named and linked at its first mention.
  - One deep link where the post talks about a page (a ps·db game page, not
    only the home page).
  - Short plain sentences and short paragraphs. No em dash.
  - No closing twist line. The last paragraph says the next real step and when.
  - Numbers in a short dated list, so a reader can find them fast.
- **Source material**: anything relevant. A real incident from a buildforge.cloud
  project, a decision and why it was made, a struggle that isn't resolved yet, or
  a more general reflection with no specific project event behind it at all.
- **Hard boundaries**:
  - Not a tutorial. Don't let a post drift into "here's how you do X" structure.
  - No sales pitch and no calls to action ("try it", "sign up"). The product is
    named and linked where the post is about it, and that is all.
  - Must be transparent about struggles along the way. A post that only recounts
    the win and skips what was frustrating, confusing, or still broken is
    off-brand for this blog. The struggle is part of the point.

## Post shape — no forced length or cadence

Don't impose a target word count or a "should have posted by now" pressure on
either the user or the drafting process:

- A short entry (a paragraph, even ~100 words) about one specific discovery or
  screwup is a complete, legitimate post — don't pad it out to look more
  substantial.
- A long post-mortem is also fine at full length — don't truncate it to fit some
  assumed norm.
- Never add meta-commentary apologizing for a gap since the last post ("sorry for
  the radio silence"). Just post the next thing.
- Publish when there's something real to say (a milestone, a blocker, an insight),
  not on a schedule.

## Mechanical rules that keep the voice from drifting

These exist because the two failure modes for this kind of writing are specific
and predictable: collapsing into an unfiltered operational dump, or drifting into
an instructional/tutorial tone without meaning to (the second one is the harder
trap given the subject matter looks like technical documentation from a distance).

- **Open where the tension is, not with a summary of conclusions.** Don't build up
  chronologically ("first I did X, then Y") — but don't open with an executive
  summary of the findings either. That's an abstract, and it's the fastest way to
  make a post read like a report. Open at the moment something stopped making
  sense, or where the stakes actually were, and let the reader arrive at the
  conclusion roughly the way I did. One striking number can open a post; three of
  them stacked with supporting detail cannot.
- **No second person.** Never write "you should..." or "if you want to do this,
  first...". Stay in first person, describing what *I* did and decided. This is the
  mechanical enforcement of "not a tutorial" — tone alone drifts, this rule doesn't.
- **Externalize raw artifacts, don't inline them.** Long terminal output, full
  diffs, or verbose logs don't belong pasted into the narrative — link to the
  commit/PR (only for this repo or the guard pack, the public ones — see the colophon note below)
  or summarize the shape of it in prose instead of dumping it.
- **Select facts by what they do for the reader, not by whether they're true.** A
  fact must first serve the brief's one point for the brief's reader (step 0). Of
  those, a detail earns its place if it changed my thinking, or if it shows what
  the work actually felt like. Not because it was hard-won, not because it's
  interesting on its own, not because it took ages to find out, not because the
  issue lists it. Everything else already lives in the
  project's own log and issues, and belongs there instead. Watch precision
  specifically: a timestamp to the minute, a duration to the tenth of a second, an
  exact worker count — that level of precision is report register. Unless the
  precision *is* the point, round it or cut it.
- **Wrong turns must be load-bearing, never collected into a section.** Every
  substantial post needs real "this didn't work the first time" or "I got this
  wrong" content. But if it all ends up under one heading ("Where I got it wrong,"
  "Mistakes made"), the rule has been satisfied as a checkbox while the narrative
  stayed untouched. **The test: if that block can be deleted and nothing else in
  the post needs rewriting, the structure is wrong.** A wrong turn belongs at the
  point in the story where it actually misled me, so the reader is wrong alongside
  me and gets corrected alongside me. Good raw material to mine for it:
  - Where a high-level instruction got interpreted differently than intended.
  - A specific hallucination, regression, or wrong assumption the agent produced,
    and how it actually got caught.
  - The real prompt/approach iteration that fixed something — not "eventually I
    got it working," but what specifically changed.

## AI writing tells to avoid

Even on a blog that's upfront about AI involvement, prose that reads as
machine-generated is still grating to a reader, and it works against the
whole point: the writing is supposed to be recognizably Stefan's, not
recognizably a model's. Run every draft against this before calling it done.

- **No em dashes.** This is the single most common tell and worth naming on
  its own. Use a period, comma, colon, or parentheses instead. Rewrite the
  sentence if none of those fit cleanly rather than reaching for the dash.
- **No stock AI vocabulary**: seamless, leverage, robust, comprehensive,
  cutting-edge, game-changer, transformative, innovative, delve, dive into,
  unlock, unleash, elevate, "in today's fast-paced world," "it's worth
  noting," "at the end of the day," "needless to say."
- **No "not just X, but Y"** or other symmetric rhetorical constructions
  that sound composed rather than spoken.
- **No forced rule-of-three lists** ("fast, flexible, and reliable") when
  the real thought only has one or two parts. Say the actual number of
  things, not a stylized triad.
- **No throat-clearing transitions** ("Additionally," "Furthermore,"
  "That said," "It's important to note that") — just say the next thing.
- **No manufactured on-the-other-hand balance.** If the honest take is
  one-sided, let it be one-sided instead of hedging toward false symmetry.
- **Vary sentence length and structure like an actual person typing this
  out**, not a template applying the same clause pattern repeatedly.

If a full draft comes back clean on every other rule in this file but still
*reads* like AI wrote it, that's a real problem worth fixing before it ships,
not a nitpick to skip.

## Structural tells — the report failure mode

The list above catches prose that *sounds* machine-written. This one catches a
draft where every sentence passes and the **shape** is still a report. This is the
more common failure on this blog, because the source material (engineering logs,
issues, commit history) is genuinely report-shaped and that shape transfers
without anyone deciding to transfer it.

Any one of these is worth a restructure, not a tweak:

- **Section headers that are topic labels rather than moments.** "Search Console
  API access" is a bucket. "The number that made me stop" is a moment. A moment
  may carry the topic word a searcher uses ("I blamed the domain move"); that
  helps the post get found and is still a moment (blog#30).
- **Sections of roughly uniform length**, each opening a subject and closing it
  cleanly before the next. Real narrative sections are lopsided.
- **An opening that summarises the findings** before anything is at stake.
- **Enumerated findings** — "Three worth recording," "Two things worth noting."
  Nobody talks like that. It's the register of a status update.
- **A "Still open" / "Next steps" close.** Ending on unresolved things is honest
  and good; ending on a *checklist* of them is bookkeeping. Say what's still
  nagging, not what's still on the list. One plain last paragraph with the next
  real step and its date is fine; a closing twist line is not (blog#30).
- **The post is a survey** — several incidents each getting a fair share of space.
  That means it has no spine. Several incidents can absolutely appear in one post,
  but as evidence for one thread, never as a catalogue.

## Workflow

### 0. Write the brief before anything else

Write six lines, in the conversation, or in the PR body when a worker writes the
text. A LinkedIn text needs them too (`docs/linkedin-drafts.md`). With a vague
seed, a line may not have its answer yet: mark it open, and close it from step 1's
answers and step 2's research. No draft line comes before all six are filled.

1. **Channel and angle**: where the text goes and what it is for, and the angle
   that follows (see "Angle" in the identity block).
2. **Reader**: who exactly. For LinkedIn: architects, IT leads and consultants in
   Stefan's network, who know him only from work. For a post: the searcher with
   the problem.
3. **What they care about**: their problem or question, in their words.
4. **The one point**: one sentence, "<reader> should care because ...". A fact
   about the product ("23 of 90 are Mature") is not a point.
5. **After reading they should**: think or do one thing. This steers the draft.
   A post or a LinkedIn text itself still has no call to action.
6. **Facts kept, and facts cut**: the facts that serve the point, and each one cut
   with why.

The point wins over a fact list. When the seed or the issue lists facts that do
not serve the point, cut them and say so in the PR, even when it says to keep
them. If line 4 is still open when the draft would start, there is no text to
write yet: say that instead of drafting.

This step exists because a LinkedIn text passed every other rule in this file and
Stefan still rejected it (decision 6869): nobody had asked why its reader should
care. "Before and after" below works through that text, and blog#186 has the
research behind the brief.

### 1. Gather what's specific to *this* post

Don't re-ask about the blog's identity above — that's fixed. Only ask for what's
missing for this particular post:

- **Seed** — the rough topic, incident, or feeling prompting this post.
- **Product**: which product the post is about, and which of its pages the post
  talks about, if any. That gives the first-mention link and the deep link (see
  "How a post gets seen" above). A post with no product is fine; say so.
- **Source material** — a specific project/session/incident to ground it in (point
  at git history, an issue, a CLAUDE.md/ops-log entry, or this conversation's own
  history if relevant), or confirm it's a freestanding reflection with no specific
  event behind it. If raw notes from the actual session exist (a scratchpad, a
  chat log), use those as source material rather than reconstructing from memory.
- **The honest struggle** — what part of this didn't go smoothly? Use the three
  prompts above (intent vs. interpretation, a specific agent misstep and how it was
  caught, the real fix) if the user doesn't have one ready.
- **Anything off-limits** — a client/person/detail that shouldn't be named, a
  secret that shouldn't leak (check against the buildforge.cloud CLAUDE.md's known
  secrets/tokens before including any real command output verbatim — this matters
  concretely, not hypothetically: that file holds live API tokens and infra
  details that must never end up quoted in a public post).

If the seed is vague ("something about the giscus thing"), that's fine to work
with — resolve specifics via step 2's research rather than interrogating the user
further.

### 2. Produce the Gemini research prompt

This is the actual deliverable of this step. Fill the template below in from the
brief, step 1's answers and the fixed identity block above, and output it as a single
copy-pasteable fenced block. Don't call Gemini yourself — hand the prompt back for
the user to run.

```
I'm doing research to help me write a post for my personal dev-journey blog.
Ground everything you tell me in what this blog actually is. Don't give me
generic blogging or content-marketing advice; it doesn't apply here.

WHAT THE BLOG IS:
- Its main job is to get my products seen. This post is about
  {product and its URL, or "no product" if none}. It gets seen by being a post
  a searcher wants to read to the end, not by pitching.
- It is also my personal record of building things, mostly with AI agents doing
  the actual implementation.
- Readers: people who search for the problem this post is about. Mostly
  developers. This post's reader: {the reader, and what they care about}
- The point it makes for that reader: {the one point, or "open: help me find it"}
- No fixed narrative arc. Posts vary; the throughline is honesty about what
  actually happened.
- Voice: personal journal, first person, informal, short plain sentences.
- Reader goal: know what the work was really like, and where the product is.
  Not persuaded, not taught a how-to.
- Hard rules: NOT a tutorial. No sales pitch and no calls to action, but the
  product is named and linked where the post is about it. MUST be honest about
  what struggled or went wrong, not just the win.

WHAT THIS POST IS ABOUT:
{seed}

SOURCE MATERIAL / WHAT ACTUALLY HAPPENED:
{source material, or "no specific incident, a general reflection" if freestanding}

THE HONEST STRUGGLE I WANT TO INCLUDE:
{the honest struggle from step 1}

WHAT I WANT FROM YOU:
1. Angle: given everything above, what's the most honest and specific way to
   frame this post? Flag any framing that would drift it toward a tutorial or a
   sales pitch so I can avoid it.
2. Search words: what would someone type into a search engine when they have
   the problem this post is about? Give me 3 to 5 phrasings I could build the
   title from.
3. Structure: a loose shape for the post (not full prose), matching journal
   voice, not listicle or how-to voice.
4. What's already out there: if this topic has been written about a lot
   elsewhere, tell me what the common takes are so I don't just repeat them, and
   flag anything commonly claimed that's actually wrong or oversimplified.
5. Honesty check: push back if my framing of "the struggle" above looks like
   it's papering over what actually happened, or ask me clarifying questions to
   get closer to what's real.
6. Open questions: anything you'd want to know before this could become an
   actual draft.

Don't write the blog post itself. I want research and a thinking partner, not
copy.
```

### 3. When the research comes back

The user will paste Gemini's response back in. Use it to settle on an angle and
structure, but don't let Gemini's suggestions override the hard boundaries above —
if its structure suggestion reads like a tutorial or a listicle, that's a signal to
push back, not to follow it because it came from research.

### 4. Find the spine before writing a word

**Do this explicitly, in the conversation, before drafting.** State the spine back
to the user and get agreement if there's any doubt. Skipping this step is what
produces a competent report instead of a post.

Write one sentence naming what the post is *about* — not its topic, but the change
in understanding or the experience underneath it. Two shapes that reliably work:

- "I believed X. Then Y happened. Now I think Z."
- "Here is what it is actually like to do W."

Then end it with the brief's point: "... and here is why that matters to
{reader}." A spine that stops at "Now I think Z" says what changed for me and
leaves the reader out.

"SEO problems on ps·db" is a topic, not a spine. "SEO is the first thing I've built
where I can't see whether I'm right" is a spine.

Then test every candidate section against it: does this earn its place as evidence
for that one sentence? Material that is true, interesting and unrelated gets **cut**,
not demoted into a smaller section. Nearly all of it is already recorded in the
project's own log, which is where it belongs.

**If the research step was skipped** (the user asked for a draft directly, which
they're entitled to do), this step is not optional — it's the compressed version of
what step 2's prompt existed to settle. Do it inline and say which spine was
chosen, so the user can redirect before there's a whole draft to argue with.

### 5. Draft the post — organize, don't originate

**This step is about structuring the user's own account, not generating journal
voice from scratch.** Handing a topic and some research to an LLM and asking it to
write reflective first-person prose reliably produces homogenized writing that
strips out the specific quirks and self-critique that make this kind of journal
worth rereading — the exact thing this blog exists to avoid.

Concretely:

- If the user has given actual raw reflections, notes, or an account of what
  happened (from step 1, or pasted in directly), organize and structure *that*
  into the post — apply the mechanical rules above, build the frontmatter, fix
  structure — but keep their actual words and specifics as the backbone of the
  prose rather than rewriting the reflective content from scratch.
- If the user hasn't given their own account yet and only a topic/seed exists,
  **ask for it** rather than inventing plausible-sounding reflections, emotional
  beats, or opinions to fill the gap. A generated "what this felt like" is exactly
  the failure mode to avoid.
- **Not all source material is a safe backbone, and the difference matters far
  more than it looks.** Raw notes, a scratchpad, a chat log, or the user talking
  through what happened are *unstructured* — organizing those is exactly right. An
  engineering log, a GitHub issue body, a CLAUDE.md section or a commit history is
  **already a report**, written deliberately in report register. Reorganizing one
  produces a report every time, and it happens invisibly: the section structure and
  the flat evidentiary tone transfer with no decision to transfer them. Mine those
  for **facts only**, and build structure from the spine (step 4), never from the
  document. **Explicit check before calling the draft done: line the post's section
  headers up against the source doc's. If they map onto each other, the source's
  structure was inherited and the post needs restructuring, however good the
  individual sentences are.** This is a real observed failure, not a hypothetical —
  the first SEO post drafted off ps·db's `ENGINEERING_LOG.md` reproduced that
  entry's section order almost one-to-one.
- When describing what the AI agent did on a project, keep a critical, evaluative
  distance from its output — describe and assess it like reviewing someone else's
  work, not just narrating "I built X."

File mechanics, per this repo's own conventions (see `CLAUDE.md`'s "Writing a
post" section — re-read it if unsure, don't assume the schema from memory):

- New file under `src/content/posts/`, using `hello-world.md` as the frontmatter
  template and `src/content.config.ts` for the authoritative schema.
- `draft: false` from the start, always. This looks backwards and is not: this
  theme filters drafts out of the content collection in `npm run dev` too, so a
  post with `draft: true` is invisible in the preview and Stefan cannot read it
  at all. Setting it true does not make the post safer, it makes it
  unreviewable. The real gate is the merge to `main`, which deploys, so write
  the file with `draft: false` and do not push to `main` until the post is
  confirmed ready. (Corrected 2026-09-10 by Stefan, after a draft was handed
  over unreadable. The correction then sat uncommitted in one checkout until
  blog#7, so every worktree went on reading the old `draft: true` rule.)
- `pubDatetime` must be a time that has already passed, unless the issue
  schedules the post on purpose. `postFilter.ts` treats a future date as a
  scheduled post, and the two builds disagree about it: `npm run dev` shows the
  post as normal, while a production build leaves it out entirely (no page, no
  index or tag entry, and since blog#66 no OG image). So the preview cannot catch
  a wrong date. Check `date -u` and use it, do not round the hour up.
  (Measured 2026-09-25 on blog#7: the same post dated one day ahead was on the
  dev home page and had no page in `dist/`.)
- **Tags**: before finalizing frontmatter, check what tags are already in use
  across published posts (`grep -h "  - " src/content/posts/*.md` under each
  `tags:` block, or just check `/tags` on the live site) so the taxonomy stays
  coherent instead of fragmenting into near-duplicates (`ai-agent` vs.
  `ai-agents` vs. `agents`). Tags are the mechanism this blog uses *instead of*
  numbered series (see "Throughline" above) — a project-name tag (`ps-db`,
  `budget-tracker`) lets a reader follow one project's thread across posts
  without forcing a linear "part 3 of" structure, and a theme tag (`meta`,
  `directing-ai`, `infrastructure`) groups cross-project reflections. Reuse an
  existing tag when the post genuinely fits it; introduce a new one when the
  post covers real new ground, don't force-fit the nearest existing tag just
  to avoid adding one. Usually 1-3 tags is enough — resist tagging a single
  post with everything it loosely touches. The schema defaults to `["others"]`
  if none are given; treat that as a sign no real tag was chosen yet, not an
  acceptable resting state.
- Watch the underscore-prefix build gotcha documented in CLAUDE.md if the post
  goes in a subdirectory.
- **Scheduling**: a future `pubDatetime` schedules a post. `deploy.yml`
  rebuilds every day at 07:05 UTC, and the post goes live at the first
  production build after its time. Until then production has no page for it
  at all, while `npm run dev` shows it as normal. CLAUDE.md's "Writing a post"
  section has the details and the 15-minute margin; read it before scheduling.
- If the post links to a specific commit/PR in this blog's own repo, or to the
  guard pack (`https://github.com/buildforge-cloud/buildforge-guards`, public
  since 2 Dec 2026, blog#159), that's fine per the site's `/colophon` page — don't link to
  or quote from any other buildforge.cloud repo, since those are private and the
  colophon explicitly says raw session/repo detail isn't published here.
  `PUBLIC_REPOS` in `tests/posts.test.mjs` names the public ones, and the test
  fails on a post link to any other.
- **Don't link a reader straight at a live app that's gated behind Cloudflare
  Access** (`budget.buildforge.cloud`, `luna.buildforge.cloud`, and any future
  app on the same pattern — see the global CLAUDE.md's "Multi-user identity
  via the Access header" section for which apps this applies to). A reader
  without Stefan's login just hits an auth wall, which is a bad link to hand
  someone. Fine to write about these projects narratively, just don't link
  out to the live instance. The projects that are actually public and
  safe to link directly are ps·db (`https://ps-db.cloud` — note it moved off
  `ps-db.buildforge.cloud` in the 2026-07-23 domain migration; the old
  subdomain only 301s now), Vedlikeholdsloggen
  (`https://vedlikeholdsloggen.buildforge.no/`, and its App Store page), Skredda
  (`https://skredda.no`), ISO
  27001 Buddy (`https://iso.buildforge.no/roadmap`; it was ISO Pathfinder
  Buddy on `iso-pathfinder-buddy.lovable.app` until Stefan's decision 4458,
  and that copy keeps the old app) and
  Comment Finder for YouTube (`https://commentfinder.buildforge.no/`, and its
  Chrome Web Store page; its repo is private, blog#70). The identity block's
  product links use the first four.
  [buildforge.cloud](https://buildforge.cloud) is also a fine generic fallback
  link. Recheck this list before linking anything new; it'll
  drift as projects go public or get gated.
- Before treating the draft as done, and again after step 6's cuts, run it against
  **both** the "AI writing tells to avoid" and the "Structural tells" sections
  above. Check for em dashes specifically, since they're easy to drop in without
  noticing, and check the section headers against the spine and against the source
  doc. Then check the
  identity block's "How a post gets seen" list: a searcher's `title`, the
  product linked at its first mention, the deep link, no closing twist line.

### 6. Ask "why does this reader care?" of every paragraph

The lists above check how a line sounds. This checks whether it should be there,
so do it as soon as a draft exists. For each paragraph, write one line that
answers "why does this reader care?" for the brief's reader. Skip the AI line, the
hashtags and the link: they are required form.

- **No answer: cut the paragraph**, even when it is true, checked or asked for.
- **"It explains the paragraph above" is not an answer.** A paragraph that only
  explains another one stays or goes with it.
- **A partial answer: keep it and deepen it** until the answer is whole.

### 7. The cold read asks why too

Step 6 is the writer's answer. Before merge, a fresh subagent gives the reader's.
It gets the text, pasted into its prompt, and one line on who it is: "you are an
enterprise architect who knows the writer from work" for LinkedIn, or the searcher
and their problem for a post. Never tell it the brief or the point. It answers:

1. Per paragraph: "why should I care?"
2. "What is the one point, and what would you do next?"
3. Every word or reference it cannot follow.

The AI line, the hashtags and the link need no answer here either. A paragraph with no answer, a point that differs from the brief's, or a word it
cannot follow is a send-back: fix it and ask a new reader, until one has none of
the three. Every round's answers go in the PR body.

### 8. Wrap

Point the user at `npm run dev` → `https://dev.buildforge.cloud/absproxy/5177/` (or
`astro dev --background` per this repo's dev-server convention) to preview before
the post is merged. The push to `main` is what publishes it.

## Before and after: the ESRB text

A LinkedIn text about ps·db, Stefan's free site for finding PS5 games, passed every
check and was merged (blog#185). Stefan rejected it (decision 6869): "Why should I
as a reader care about 'I used that data to count how many new PS5 games are rated
Mature'".

**Before: the brief that was never written.**

- Reader: not named. In effect, gamers.
- The one point: "23 of 90 new PS5 games are rated Mature". That is a fact, not a point.

**After: the brief.**

- Channel and angle: LinkedIn, so his work as an architect.
- Reader: architects and IT leads in his network.
- What they care about: what AI agents can really build, and what a person still
  has to decide.
- The one point: they should care because "I tested AI agents on a small problem
  from my gamer years, and here is what it taught me about building systems".
- After reading they should: look at how the setup works.
- Facts kept: what he decides and what the agents do. Facts cut: every rating and
  count, because none says anything about building systems.

**The question, asked of the old text: why does an architect care?**

- "I say what I want in plain words, and AI agents write the code and test it": a
  partial answer, as it says who did what. It stays, and is deepened with what
  worked and what did not.
- "I used that data to count how many new PS5 games are rated Mature...": No answer.
  Cut. The lines on what the ESRB is only explain it, so they go too.
- "ps·db lists 90 games ... 23 of the 90 are Mature": No answer. Cut, though the
  numbers were checked and the issue asked for them.

**The shape of the after text.** Each fact is checked in the record before use:

> ps·db merges two public game databases that sometimes disagree, and refreshes
> itself every week. [What I decided, and what the agents did, from the record.]
> [One thing that did not work, from a published post.] [What that means for people
> who design systems.]

## Inspiration, not a template

If tone calibration is ever unclear, these are worth a look — not to imitate
structurally, but as evidence this shape of writing works: Joey Hess's git-annex
devblog (unfiltered, zero-agenda daily build log), Simon Willison's
main-blog/TIL-subdomain split (lets small discoveries publish with near-zero
friction without cluttering long-form posts), and Dan Luu's writing (rejects
audience-optimized advice-giving in favor of self-auditing and evidence-based
reasoning). They are for tone only. None of them has this blog's job of getting
products seen, so don't copy their structure, and the identity above takes
precedence.
