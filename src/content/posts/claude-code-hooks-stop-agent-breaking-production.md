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

AI wrote this post, as it wrote the Claude Code hooks, or guards, that the
post is about. I read it before it went live.

On 7 July 2026 an AI agent of mine ran `docker compose up` to test
something. Buildforge is my one-person studio, and my agents work on the
same server that runs its live web apps, each in its own copy of a project's
code, with the live app's own compose file in it. The deploy runs on that
server too: a GitHub workflow, run by a GitHub Actions runner installed on
the server, that checks out each new version into a folder named after the
project and starts it. Compose names a project after the folder it runs in,
by the folder's own name and not its full path, and the agent's copy sat in
another folder with that same name. So compose took the live containers for
its own. It didn't start a test copy next to the live app: it recreated the
live containers.

The live database password only reaches the app through the deploy. This
run took a throwaway test password instead, from the `.env` file in the
agent's copy, which compose reads by itself. The database's stored data
still held the live password, because the Postgres image only sets its
password when that data is first created. So the app in the new containers
couldn't log in to its own database, and the site was down for three or four
minutes, until a re-run of the deploy put the right containers back.

## A rule, then a hook

The first fix was a sentence: never run a live app's own compose file, not
even to test. It went into `CLAUDE.md`, the instructions file that Claude
Code loads into every session on that server. But a rule in a file only
holds while the agent reads it and follows it.
[My post on running a team of agents](/posts/building-an-ai-agent-team/)
has more on why that wasn't enough.

So the rule became a hook. Claude Code can run a small program of mine before
each action an agent takes, such as a shell command or a file read, and the
program can refuse the action and tell the agent why. Mine is called
compose_guard, as it guards `docker compose` commands. It's one Python file,
and it refuses `docker compose up` unless the command names a project with
`-p` and a compose file with `-f`. That's how a test stack is started next
to the live one: under a project name of its own, from a compose file made
for tests. By September my project template, the starter repo each new
project of mine is made from, gave every new project its own copy of
compose_guard. On 25 September it also went into my user-level Claude Code
settings: the settings file in my home folder, which Claude Code reads in
every project. So since then it runs in every session on that server,
whatever the project.

## The hook that blocked every command

On 22 September the guard got in the way without even running. A project
folder was renamed while a Claude Code session was still open in it, and the
session kept looking for the hook at the old path. A hook that ends with
exit code 2 tells Claude Code to refuse the command. Python ends with that
same code when the file it was told to run isn't there. So every shell
command in that session was refused.

The guard itself never refused that way. It prints a small JSON answer that
says "deny", and then ends with exit code 0, as a success. When something
goes wrong inside the guard, it catches the error itself and lets the
command through. The one case that leaves open is a guard that can't start
at all, such as one whose file is gone. So since then the hook command, the
line in Claude Code's settings that starts the guard, ends in `|| true`,
which turns Python's exit code 2 for a missing file into a pass. So the
guard fails open: when it can't give an answer, the command goes through.
The cost is that a guard that breaks quietly guards nothing, and the command
runs as if it weren't there.

## It missed the command on the next line

At the end of November I moved compose_guard, and three other guards I'd
written by then, out of my own setup and into a public pack,
[buildforge-guards](https://github.com/buildforge-cloud/buildforge-guards),
so anyone who runs Claude Code can use them. An AI agent did the move,
working through one GitHub issue per step, and a second agent reviewed each
pull request before it was merged. The move started with a review of
compose_guard against the rule it was written for, never to run a live app's
own compose file, and that review found commands it should have refused and
didn't.

An agent's shell command can run over several lines. The guard cut it into
separate commands at `;`, `&&` and the like, and checked how each one
starts. It split the text into words with Python's shlex library, which
reads a line break as a space, so `docker compose up` on the second line
became the middle of the first line's command, and was never checked. It
also stopped reading after the first `docker compose` command it allowed, so
a second one later in the same command got through.

That was the guard I'd been running in every session since September. I have
no sign that an agent ever got a command past it that way.

The fixes went out on the pack's first day, 30 November 2026, in three
releases. The first two also listed, in the repo's README, what the guard
still let through. The third made it refuse those too. `docker run` is now
refused every time. `docker compose stop`, which takes a whole live app
down, gets the same rule as `up`: refused unless the command names its own
project and file with `-p` and `-f`. The same goes for the old
`docker-compose` spelling, and for these commands inside `bash -c '...'`.

Then one fix went too far. The issue for that third release also asked the
guard to refuse `docker start`, and the agent did what it asked. But
`docker start` only starts a container that already exists: it recreates
nothing and takes nothing down. The reviewing agent checked the guard
against the steps my project template gives for putting a database back from
a backup: stop the app with `docker stop`, restore the data, start the app
with `docker start`. An agent following those steps would stop the app and
then be refused the start, and the app would stay down. `docker start` was
allowed again before that pull request was merged.

Each guard now has a page of its own in the repo, and each page has a list
called "It does not catch everything". compose_guard's list includes
`docker stop` on a container by name (outside compose, the guard only
refuses commands that make a new container, such as `docker run`), a command
sent to another machine over `ssh`, and a command with `-p` whose `-f`
points at the live compose file itself. My live compose files give some
containers a fixed name, which doesn't change with the project name, so a
test stack started from one still runs into the live containers. A project
can list its live compose files under `protected_compose_files` in
`.claude/guards.json`, a settings file the guard reads, and then that is
refused too. The page also names a safe command it refuses anyway:
`docker compose --dry-run up`, which changes nothing.

## Four guards, and one that refuses every write

compose_guard is one of four. push_guard guards `git push`: it refuses a
push to main, because on a repo that deploys on push, a push to main goes
live with no review. It also refuses `gh pr merge`, the merge command of
GitHub's command-line tool, so the agent that wrote a change can't merge it
too. push_guard's own page says the agent opens a pull request and a person
merges it. In my setup it's not a person but a second Claude Code session:
it reviews the pull request and then merges it with a script. The script
merges only when the tests passed, and a change to how a page looks also
waits for my yes. The guard only sees the command the session runs, here
the one that starts the script, and not the `gh pr merge` that the script
runs inside it. push_guard's page lists that under "It does not catch
everything". So in my setup the script, not the guard, decides when that
session may merge.

context_guard guards a session's context, the text the model keeps in view.
It refuses actions that would fill it: a whole pull request diff, a long
file read in full, and any file the session writes, since the file's text
goes into that view too. The session can still get files written: it has
Claude Code start a helper agent, a subagent, to write them. The guard lets
a subagent's writes through, and their text stays out of the main session's
view.

memory_nudge nudges the agent when it saves a memory: a small Markdown file
in Claude Code's memory folder that later sessions read back, so a lesson
outlives the session. The first time the agent writes each memory file in a
session, the guard refuses the write once and asks whether a test or a hook
could enforce that lesson instead of the agent remembering it. The second
try goes through.

Each guard is one Python file with no packages outside the standard library,
and each has its own tests. The pack is MIT licensed. Three of the guards
install together as a Claude Code plugin, with two commands typed in Claude
Code instead of a line in the settings for each guard:

```text
/plugin marketplace add buildforge-cloud/buildforge-guards
/plugin install buildforge-guards@buildforge-guards
```

The first adds the pack's repo as a place to install plugins from, which
Claude Code calls a marketplace. The second installs the plugin by its own
name, then `@` and the marketplace's name, and here the two are the same.

context_guard isn't in the plugin. It only suits a session that hands every
file write to a subagent, as above. Most sessions write their own files, and
there it would refuse every write, so it's installed by hand, in a project
that works that way.

## A kit that isn't built

The guard pack is also meant to be one part of a bigger, paid bundle, the
Buildforge Kit, and the Kit doesn't exist yet.
[The Kit's page](https://buildforge.cloud/kit) lists three parts: the
project template I start from, these guards with my other safety checks
(such as a scan for secrets on every commit), and a playbook with what it
costs each month to build and run products with AI agents, what broke and
why. It would cost about 39 USD, once. The page is a test of whether anyone
wants it. It has a form for an e-mail address, and with fewer than 50
addresses in the 14 days after it went live, I don't build it. Those 14 days
end on 16 December 2026.

On 16 December I count. Under 50, the Kit stops there, and each address gets
one e-mail saying so. The guard pack is public and MIT licensed already, so
it doesn't wait on that count.
