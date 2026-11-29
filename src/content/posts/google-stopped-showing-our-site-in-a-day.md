---
author: Stefan M. Gulbrandsen
pubDatetime: 2027-01-26T07:00:00Z
title: "Site disappeared from Google in one hour: still indexed, impressions down 99%"
slug: google-stopped-showing-our-site-in-a-day
featured: false
draft: false
tags:
  - ps-db
  - seo
description: My Google traffic dropped in one hour on 26 October. ps·db, my PS5 game database, was still indexed in Search Console, with no manual action. What I checked.
---

Until 17:59 UTC on 26 October 2026, Google showed [ps·db](https://ps-db.cloud), my
PS5 game database, 10 to 30 times an hour in its search results. From 18:00 it
showed it 0 or 1 times an hour. It stayed there.

On 25 October the site had 441 impressions in Google. On 30 October it had 5.
Every page's impressions fell at once, and the searches for the site's own
name fell with them.

## I blamed my own deploy

At 17:17 UTC that day, 43 minutes before the fall, a change of mine went live.
It gave the home page a new title and description. So the first suspect was
easy.

It didn't hold up. The change touched the home page only. No game page, no
sitemap, no robots.txt, no canonical, nothing the whole site shares. To cause
this, Google would have had to read the new home page inside those 43
minutes, then lower every other page within the hour because of one page's
title. No Google system I know of works that way.

The page that settled it was [Once Human's](https://ps-db.cloud/games/once-human).
Google had last crawled it on 11 October. It stopped ranking at 18:00 on 26
October, in the same hour as the home page. So did Metro 2039's page, last
crawled on 16 October. Nothing Google had read on those two pages had changed.
Whatever happened was a judgment Google made about the site as a whole, not about a page Google had
just read again.

The rest of that afternoon went the same way. Seven production deploys, all
green, each checked on the live site. A data update at 18:27, after the fall
had begun. And if the firewall in front of the site had blocked Google's
crawler, pages would drop out over days, as each recrawl failed. That
doesn't take down a page
Google hasn't visited in two weeks, inside one hour.

## Indexed, but not shown

URL Inspection in Search Console, on the home page and two game pages, said
"Submitted and indexed" for all three. Robots allowed them, and Google's
chosen canonical was ours. I looked at Manual actions and Security issues
myself: nothing in either. Google Safe Browsing said no unsafe content.

Nothing had been removed. The home page still ranked, at an average position
of 36 where it used to be 7.4. Searches for the name, "ps db" and
"playstation database", went from 178 to 3. A noindex, a removal or a block
takes pages out. This left every page in and pushed them all down.

One number looked off at first. Search Console gave 26 October 171
impressions, about half a normal day, for a fall that came at 18:00 UTC. Its
days run on Pacific time, so its 26 October starts at 07:00 UTC, 11 hours before the fall. About 11
hours at the old rate of roughly 15 an hour makes about 165, close to the 171
it counted.

## What an agent can't read

An AI coding agent that works on ps·db for me went through its code and the
live site, and wrote it
up on 31 October. It could not read Search Console, the firewall in front of the site
or the server logs, and it wrote those down as unseen, never as "none". So
the write-up asks me for four checks before any fix, to close what it couldn't
see. None needs code, and the first three are in any site's Search Console:

1. URL Inspection on the home page, for when Google last crawled it. If that
   was before 17:17 UTC on 26 October, Google never read my change before the
   fall.
2. Settings, then Crawl stats: response codes and host status by day, 20 to
   30 October. A jump in 5xx or 4xx answers, or in robots.txt failures, on the
   26th would point at the deploys or at the firewall.
3. Removals, all three tabs, for any request or SafeSearch flag. Then Review
   snippets under Enhancements: did Google ever show review stars for the
   site, and is anything
   flagged?
4. The firewall's security events for 25 to 27 October, for the verified
   Googlebot: any challenge or block.

The write-up has no results for them.

## Only Google

ps·db has its own visitor analytics, which count sessions by where they came
from, and the same agent could read those, so there was a
second source. In the 12 days to 26 October, 47 sessions came from Google, 1
to 7 a day. In the 4 days after, none. Bing, DuckDuckGo and Brave sent about
5 a day before, and about 5 a day after.

So it was Google, and only Google. And Google had changed something. Search
Engine Roundtable reported volatility on 24 October, then on 27 October
[a new spike](https://www.seroundtable.com/google-search-ranking-volatility-42379.html)
that "seems to have started about 12 hours ago". Rank trackers, which score
how much Google's results move each day, put Monday 26 October at 9.4 out of
10 (Semrush) and 10 out of 10 (Wincher and Serpstat).
Google has confirmed nothing. Its
[Search Status Dashboard](https://status.search.google.com/) listed no update
for that date. The last one it listed was the September spam update, which
began on 24 September and ended 13 days later, almost three weeks before the fall. None of these sources is exact about
the hour. "The same day" is as far as they go.

Google's page on [core updates](https://developers.google.com/search/docs/appearance/core-updates)
has a part for "a sustained, large drop in position for your site as a
whole". It says to check the "site overall (not just individual pages)", and
that "it could take several months for our systems to learn and confirm that
the site as a whole is now producing helpful" content. That changed what I
was looking for. I stopped hunting for one thing that broke at 18:00, and started asking
what Google might be marking down across about 3,000 pages.

## What Google might be counting

The write-up gave each suspect a word for how sure it was: high, medium or
low. It was surest, and rated it high, that Google had re-scored the site as
a whole that day. What it had scored was less sure. My home page change it rated low,
along with removals, robots.txt, the old domains and a firewall blocking
Googlebot. The other changes I shipped between 5 and 26 October it ruled out. That left
four suspects, and I had built each of them myself: thin game pages, titles
changed to match searches, words only the crawler saw, and review stars from
another site's ratings.

The thin pages first, rated medium and the likeliest. 3,149 of the sitemap's
3,154 URLs are game pages. On a sample of 40, fetched the way Googlebot
fetches them, the median page had 134 words, and 83 without the list of
similar games. A game page's one paragraph of text is the game's summary from IGDB, a public
game database ps·db draws on, word for word, cut at 200 characters. Publishers
write those summaries, and IGDB and the stores show the same text. No sentence
on a game page was ps·db's own. A median of 32% of each page's three-word phrases
also turned up on other pages. Google's [spam
policies](https://developers.google.com/search/docs/essentials/spam-policies)
give "Scraping feeds, search results, or other content to generate many
pages" as an example of what Google calls scaled content abuse. What speaks against that reading: ps·db is
a database people use, with two sources matched up, filters and similar games.
On a page of 83 words, little of that shows.

The retitling is mine twice over. On 29 September every game title got "age
rating" and the time to beat. My check on 14 October said it worked, and my
[post that day](/posts/how-ps-db-got-indexed-by-google/) called it a win:
searches with "age" in them went from position 40.1 to 16.2. On the 126 pages
that check measured, those searches went from 15 impressions to 116. On 14 October
the titles changed again. The page description now opened with the age rating, and the
title ended in "ESRB rating | ps·db". ESRB is the US age rating for games.
Google's page on [helpful
content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
lists warning signs, and the first is "Is the content primarily made to
attract visits from search engines?". 3,000 pages retitled twice in a month to
match search patterns may well read as a yes. The write-up rated the
retitling low to medium, as a contributor.

And the visible page never said "age rating". ps·db builds its pages in the
browser, and crawlers get a plain HTML version of each one. For a game rated
Teen, that version said "ESRB Age Rating: Teen". A visitor saw a badge with a
"T" on it, and "ESRB: Teen" only in a hover tooltip, which a phone never
shows. The spam policies list, as cloaking, "Inserting text or keywords into a
page only when the user agent that is requesting the page is a search
engine". The visitor did see the rating, but only as the letter on the badge. And
"age rating" was the exact phrase the titles were built around. The write-up
rated those crawler-only words low as the cause, and low to medium as a
contributor.

One more thing came out of comparing the crawler's page with the visitor's. Search Console's live URL test
has no "Googlebot" in its user agent, so ps·db served it the browser's page.
The live test showed what a browser gets, not what Googlebot is served.

## A rule I was breaking anyway

Every game page's structured data had an `aggregateRating`: IGDB's score and
its count of ratings, offered as review stars. 36 of the 40 sampled pages had
it, so about 2,800 across the site. Google's [review snippet
guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
say: "Don't aggregate reviews or ratings from other websites." IGDB's score is
collected on igdb.com, not on ps·db.

The write-up rated it low as the cause, and high as a broken rule. Google's
stated penalty is a manual action,
after which the markup is ignored, and there was no manual action. A breach
like this costs stars, not rankings. But it was a plain breach on most pages,
and a judgment about the whole site may count it.

Both rule breaks, the review stars and the words only the crawler saw, were
gone on 31 October. The `aggregateRating` went, and the
scores stay on the page as plain facts. The game page now spells the rating
out beside its badge: "Age rating: ESRB Mature, ages 17+".

That wording took one wrong turn. The first wording proposed was "ESRB Teen,
ages 13+". The agent wrote the test before the change: render the crawler
page with and without a rating, take every word the rating adds, and require
each one on the visitor's page. "ESRB Teen, ages 13+" failed it for every
rating, because the crawler page says "age rating" twice. Keeping the "age
rating" searches meant the visitor page had to say it too.

## Waiting on Google

No single cause is proven, so the write-up weighed three fixes by how sure
each problem was, against what the fix would cost.

Fix 1 stops the two rule breaks. It is small and low risk, and it went live
on 31 October. The write-up doesn't expect it to bring the rankings back. It
takes away two things a spam system could count.

Fix 2 takes the thinnest pages out of the index. The game pages with no Google
impressions in the 90 days before 26 October, and nothing beyond IGDB's own
data, get a noindex and leave the sitemap. It is a small to medium job with
medium risk: if Google's change reverses by itself, those pages lose their
search traffic for weeks after the noindex comes off.

Fix 3 gives each page something only ps·db has: the full summary, both
scores side by side, the time to beat against the genre, and why each
similar game is similar. It is the most work, medium to high, and its risk
is low to medium. It is also the one aimed at the likeliest cause.

I chose fix 1 now, and fix 2 only if a reading of Search Console on 11
November shows no recovery.

The numbers, as of 31 October. Search Console, Google only:

- Impressions a day, 22 to 25 October: 333, 362, 371, 441.
- 26 October: 171. About 10 to 30 an hour until 17:59 UTC, then 0 to 1.
- 27 to 30 October: 3, 3, 4, 5.
- Pages with impressions: 763 in the 14 days before the fall. After the fall, 8,
  with 15 impressions between them.
- Searches for the name: 178 before, 3 after.
- Home page average position: 7.4 before, 36 after.

ps·db's own analytics, sessions by referrer:

- Google: 47 from 15 to 26 October, 0 from 27 to 30 October.
- Bing, DuckDuckGo and Brave: 65 from 15 to 26 October, then 20 from 27 to
  30 October. About 5 a day both times.

## What the two readings showed

I wrote the parts above on 31 October 2026, the day fix 1 went live. I set
two readings then. Both are in now.

The first was on 11 November: impressions a day in Search Console. I had
set the bar at 100 a day. Under it, fix 2 was next. From 27 October to 10
November, Google showed ps·db 0 to 6 times a day, and 3 times on 10
November. So fix 2 went live on 11 November, the day of the reading: the
thinnest game pages got a noindex and left the sitemap.

Then the impressions came back. Search Console counted 128 on 11 November,
402 on 12 November, 457 on 13 November and 430 on 14 November. From 15
November it was 2 to 10 a day again.

I can't give fix 2 the credit. Taking thin pages out was meant to change
how Google judged the whole site, but a Google core update, one of its broad
changes to how it ranks every site, began on 10 November, the day before fix 2. The return may be the update, fix 2, or both, and the dates alone cannot
tell which.

The second reading was due on 25 November and taken on 29 November. Search
Console counted 2 impressions on 25 November and 4 on 26 November. That is
under 100 again, and far below the 200 to 440 a day of the weeks before 26
October.

I have not read the Review snippets report, the one that says whether
Google still finds review stars on the site. These readings came from Search
Console's API, and the API has no such report. URL Inspection, which checks
one page at a time, returned nothing on review snippets, valid or not, for
the home page and two game pages. Google had crawled all three after fix 1:
the game pages on 13 and 28 November, the home page on 25 November. So the
report should show 0 valid items, as the stars are gone. I can't say that
it does.

The drop is not over. Impressions came back for 4 days and left again, and
I don't know yet what brought them back, or what took them away again on
15 November.
