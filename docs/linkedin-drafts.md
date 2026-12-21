# LinkedIn drafts

The rules for a LinkedIn draft and for a LinkedIn Article with its cover.
The drafts are in `docs/linkedin/`. This file is not, because the tests read
every `.md` there as a draft. Moved from `AGENTS.md` (blog#178).

**The brief comes first** (blog#186). Before the first draft line, write the
six-line brief of step 0 in `.claude/skills/blog-post/SKILL.md`, in the
conversation or the PR body. The reader is Stefan's LinkedIn network:
architects, IT leads and consultants who know him only from work. So the text
is about his field (how the thing was built, what he decided, what he
learned) and never markets a product. It has its own point and is no teaser
for a post's topic. Its link is the one that serves that point: a blog post, a
product page or none, and the brief says why. Then ask "why does this reader
care?" of each paragraph (step 6 there) and cut one with no answer, even when
the issue asked for it. An Article and its share text have one brief.

**A LinkedIn draft** (blog#104) is `docs/linkedin/<name>.md`, the text as
pasted with one paragraph per line. The name need not be a post's slug. Stefan
edits and posts it himself; nothing in the repo posts it. `tests/linkedin.mjs`
holds its rules and `tests/linkedin.test.mjs` (in `npm test`) runs them: 120
to 200 words (the URL and each hashtag count as one), "AI" in the first
paragraph, 3 hashtags at most (a tag needs a letter, so `#104` is none), no em
dash, and its link as the last line. The link is a published post's URL (read
as YAML, so a `draft: true` post or a `_`-named file has none) or one of
`PRODUCT_URLS`, which a test holds equal to the skill's list of public
products. It is the draft's only link, and a draft may have none. A bare
address (`ps-db.cloud`) counts as a link, as LinkedIn makes it one. `REQUIRED`
keeps an empty folder from passing. A post's link answers 404 until the post's
date, so a draft with one is posted after it. A post that opens by saying AI
wrote it and Stefan "edited" it goes on the list in `tests/posts.test.mjs`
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
link's address, as LinkedIn shows none.

**The cold read** (blog#109, blog#186) is for a draft and for an Article with
its share text. No test sees what a reader cannot follow, or why they would
care. So before merge a fresh subagent gets only the text, pasted into its
prompt, and one line on who it is: "you are an enterprise architect who knows
the writer from work". Never tell it the brief or the point. It answers, per
paragraph, "why should I care?", then "what is the one point, and what would
you do next?", and lists every word or reference it cannot follow. The AI
line, the hashtags and the link need no answer. A paragraph with no answer, a
point that differs from the brief's, or a listed word is a send-back: fix it
and ask a new reader, until one has none of the three. Every round's answers
go in the PR body.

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
