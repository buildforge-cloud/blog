---
author: Stefan M. Gulbrandsen
pubDatetime: 2026-12-04T13:39:00Z
title: Claude Code hooks that stop an AI agent from breaking production
slug: claude-code-hooks-stop-agent-breaking-production
featured: false
draft: false
tags:
  - claude-code
  - buildforge-guards
description: buildforge-guards is a free pack of Claude Code hooks. They refuse docker compose up on live containers and git push to main. Why I wrote them, and the commands they missed.
---

AI wrote this post, as it wrote the guards the post is about. I read it
before it went live.

On 7 July 2026 an AI agent of mine ran `docker compose up` to test
something. My agents work on the same server that runs my live web apps, and
the compose file it ran was the live app's own. So compose didn't start a
test copy next to the live app. It recreated the live containers, the app in
the new ones couldn't log in to its own database, and the site was down for
three or four minutes, until a fresh deploy put the real containers back.

## A rule, then a hook

The first fix was a sentence: never run a project's real compose file, not
even to test. It went into the instructions file that Claude Code loads into
every session on that server. A rule like that holds until the first time
the agent misses it, and I told part of that story in
[my post on running a team of agents](/posts/building-an-ai-agent-team/).

So the rule became a hook. Claude Code can run a small program of mine before
each action an agent takes, such as a shell command or a file read, and the
program can refuse the action and tell the agent why. Mine is called
compose_guard. It's one Python file, and it refuses `docker compose up`
unless the command names a project and a compose file with `-p` and `-f`,
the way a separate test stack is started next to the live one. By September
the template I start each new project from gave every new project a copy.
Since 25 September it runs in every session on that server, whatever the
project.

## The hook that blocked every command

On 22 September the guard got in the way without even running. A project
folder was renamed while a Claude Code session was still open in it, and the
session kept looking for the hook at the old path. A hook that ends with
exit code 2 tells Claude Code to refuse the command. Python ends with that
same code when the file it was told to run isn't there. So every shell
command in that session was refused.

The guard itself never refused that way. It prints a small JSON answer that
says "deny", and then ends with exit code 0, as a success. So since then
each hook command, the line in Claude Code's settings that starts a guard,
ends in `|| true`. That only comes into play when Python itself fails, and it
turns that failure into a pass. Every guard fails open: if its file is
missing, or it hits a problem of its own, the command goes through. The cost
is that a guard that breaks quietly guards nothing, and the command runs as
if it weren't there.

## It missed the command on the next line

At the end of November I moved the guards out of my own setup and into a
public pack,
[buildforge-guards](https://github.com/buildforge-cloud/buildforge-guards),
so anyone who runs Claude Code can use them. BuildForge is my one-person
studio. An AI agent did the move, each step from a GitHub issue, and a
second agent reviewed each pull request before it was merged. The move
started with a review of compose_guard against its own rule, and that review
found commands it should have refused and didn't.

An agent's shell command can run over several lines. The guard split each
command into words with Python's shlex library, which reads a line break as
a space, so `docker compose up` on the second line was never read as a
command of its own. It also stopped reading after the first `docker compose` command it
allowed, so a second one later in the same command got through.

That was the guard I'd been running in every session since September. I have
no sign that an agent ever got a command past it that way.

The fixes went out on the pack's first day, 30 November 2026, in three
releases. The first two also listed, in the repo's README, what the guard
still let through. The third made it refuse those too: any `docker run`,
`docker compose stop`, the old `docker-compose` spelling, and the same
commands inside `bash -c '...'`.

Then one fix went too far. The issue for that third release also asked the
guard to refuse `docker start`, and the agent did what it asked. But
`docker start` only starts a container that already exists, and it recreates
nothing. The reviewing agent checked the guard against the steps my project
template gives for putting a database back from a backup: stop the app with
`docker stop`, restore the data, start the app with `docker start`. An agent
following those steps would stop the app and then be refused the start, and
the app would stay down. `docker start` was allowed again before that pull
request was merged.

Each guard now has a page of its own in the repo, and each page has a list
called "It does not catch everything". compose_guard's list includes
`docker stop` on a container by name, a command sent to another machine over
`ssh`, and `-p` with an `-f` that names the live compose file itself. A
project can list its live compose files in a small settings file the guard
reads, and then that is refused too. The page also names a safe command it
refuses anyway: `docker compose --dry-run up`, which changes nothing.

## Four guards, and one that refuses every write

compose_guard is one of four. push_guard refuses `git push` to main and
`gh pr merge`, because on a repo that deploys on push, a push to main goes
live with no review. context_guard refuses actions that would fill a
session's context, the text the model keeps in view: a whole pull request
diff, a long file read in full, or a file the session writes itself, since
the file's text goes into that view too. memory_nudge acts when the agent
saves a note for its later sessions. The first time it writes each note in a
session, the guard refuses the write once and asks the agent whether a test
or a hook could enforce that note instead of the agent remembering it. The
second try goes through.

Each guard is one Python file with no packages outside the standard library,
and each has its own tests. The pack is MIT licensed. Three of the guards
install together as a Claude Code plugin. context_guard isn't one of them,
because it refuses every file write the session makes itself, so a session
that writes its own code can't write anything. It fits a session that has
Claude Code start a helper agent, a subagent, to write the files. The guard
lets a subagent's writes through, and their text stays out of the main
session's view.

## A kit that isn't built

The pack is one part of the BuildForge Kit, which doesn't exist yet.
[The Kit's page](https://buildforge.cloud/kit) lists three parts: the
project template I start from, these guards with my other safety checks
(such as a scan for secrets on every commit), and a playbook with what it
costs each month to build and run products with AI agents, what broke and
why. It would cost about 39 USD, once. I'll only build it if 50 people leave
their e-mail address on that page within 14 days of it going live, and those
14 days end on 16 December 2026.

On 16 December I count. Under 50, the Kit stops there, and each of those
addresses gets one e-mail saying so. The guard pack is public and MIT licensed
already, so it doesn't wait on that count.
