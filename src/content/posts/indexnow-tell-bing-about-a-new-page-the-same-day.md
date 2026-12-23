---
author: Stefan M. Gulbrandsen
pubDatetime: 2027-03-16T07:00:00Z
title: "IndexNow: tell Bing about a new page the same day, and what it did for ps·db"
slug: indexnow-tell-bing-about-a-new-page-the-same-day
featured: false
draft: false
tags:
  - ps-db
  - seo
description: My PS5 game database, ps·db, uses IndexNow to tell Bing which pages are new or changed. How the key file and the ping work, and the visitors from Bing and DuckDuckGo before and after.
---

AI wrote this post, and I, Stefan, read it and edited it.

In late October 2026, Google stopped showing [ps·db](https://ps-db.cloud/), my
PS5 game database. I wrote about
[that drop](/posts/google-stopped-showing-our-site-in-a-day/) in a post of its
own. Three other search engines kept sending people. From 2 to 29 November,
Bing, DuckDuckGo and Brave brought 57% of the site's visitors.

ps·db updates its game data once a week. Since 1 December, each update ends by
telling Bing, the same day, which pages are new or changed. It uses IndexNow for
that. Three weeks later, the number of visitors from Bing and DuckDuckGo has not
gone up.

## What IndexNow does

IndexNow is a free way for a site to tell search engines that a page is new,
changed or gone. Without it, a search engine finds out the next time it visits
the page by itself, and that can take days or weeks. With it, the site sends a
list of page addresses, and the search engines that take part share the list
with each other.

Bing takes part. DuckDuckGo gets
[most of its links from Bing](https://duckduckgo.com/duckduckgo-help-pages/results/sources),
so a page Bing knows about can turn up there too. Google and Brave are not on
[IndexNow's list](https://www.indexnow.org/faq) of search engines. So IndexNow
does nothing about a drop in Google. It is for the people who search somewhere
else.

## A text file and one request

The setup has two parts. The first is a key: a string of letters and numbers
that the site's owner makes up. It goes in a plain text file at the root of the
site. The file is named after the key and holds only the key. A search engine
opens that file to check that the message came from someone who runs the site.

The second part is the message, called a ping. It is one web request to
`https://api.indexnow.org/IndexNow`, with the site's name, the key and the list
of addresses. One ping can hold up to 10,000 addresses.
[IndexNow's documentation](https://www.indexnow.org/documentation) shows an
example.

On ps·db, the ping is the last step of the weekly update. Each game has a page
of its own, like [this one](https://ps-db.cloud/games/once-human) for the game
Once Human. The ping lists only the game pages that are new or changed that day.
IndexNow's FAQ says to do it that way: send a page when it changes, and leave
the older ones to the sitemap, the file that lists a site's pages. If a ping
fails, ps·db writes that in its log and the update finishes as usual.

## A 200 only means the list arrived

The answer to a ping is a number. IndexNow's documentation says what each one
means:

- 200: the list was received.
- 202: the list was received, but the key is not checked yet. A first ping can
  get this one.
- 400: the request has the wrong format.
- 403: the key is not valid. The file may be missing, or the key is not in it.
- 422: an address is not on the site, or the key is too short, too long or has a
  character that is not allowed.
- 429: too many requests.

It is easy to take a 200 for success. But
[Bing's page on IndexNow](https://www.bing.com/indexnow/getstarted) says a ping
does not guarantee that Bing will read a page, or put it in its search results.
So a 200 could not tell me if the pings helped. I looked at the visitors.

## Three weeks of pings

I count the people who come from Bing and DuckDuckGo each week and stay a
little: they see two or more pages, or spend 10 seconds or more on one. Brave is
in the 57% above but not in this count, because it does not use IndexNow. The
numbers here, and the 57%, are from ps·db's own visitor statistics. They were
read on 19 December 2026. The last row was added on 23 December, when that week
was over.

| Week starting Monday            | Visitors from Bing and DuckDuckGo |
| ------------------------------- | --------------------------------- |
| 19 October                      | 23                                |
| 26 October                      | 32                                |
| 2 November                      | 34                                |
| 9 November                      | 25                                |
| 16 November                     | 27                                |
| 23 November                     | 27                                |
| 30 November (first ping, 1 Dec) | 25                                |
| 7 December                      | 19                                |
| 14 December                     | 22                                |

The two full weeks after the first ping are the two lowest in the table. So far,
IndexNow has not brought ps·db more visitors.

It is too early to say that it never will. With one update a week, there is only
one ping a week. The numbers are also small, and a few people more or less
change them a lot, so I can't say that the pings made it worse either. And other
things on the site changed in the same weeks. Even a rise would not have proved
that IndexNow did it.

A check like this needs numbers from before the first ping. The table has six
weeks of them. Without those, there would be nothing to compare the 19 and the
22 with.

## What the table can't show

A visit is the last step. Before it, Bing has to read the page, add it to its
index (the pages it can show in results), and show it high enough that someone
clicks. My table counts only the last step. The steps before it can be seen in
Bing Webmaster Tools, a free service for site owners.
[Its IndexNow report](https://blogs.bing.com/webmaster/2024/3/Optimize-your-Impact-with-IndexNow-Insights/)
lists the pages a site has sent and whether each one is in Bing's index. A page
that is not there can't bring any visitors, however many pings it gets.

The pings stay on. They are free, they run by themselves, and a failed one stops
nothing. But a ping only says that a page has changed. It does not ask Bing to
put the page higher in its results. What I don't know yet, on 23 December 2026,
is how high ps·db's pages come in those results. That may matter more than the
pings. ps·db has just begun to fetch its numbers from Bing Webmaster Tools once
a week, so that is where I will look next.
