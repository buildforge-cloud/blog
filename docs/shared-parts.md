# Shared parts

The files blog takes from buildforge-starter: how to update one, what its
tests check, and what the nginx rig can and cannot show. Moved from
`AGENTS.md` (blog#202).

**Shared parts (blog#19).** `scripts/shared_checks.py`,
`tests/check_nginx_headers.py`, `tests/css_tokens.py`, `tests/nginx_rig.py`
and `tools/psi.py` are buildforge-starter releases, pinned byte for byte in
`scripts/shared-checks.lock`. Do not edit one here: `npm test` runs the pin
tool and fails on a hand edit. Take a fix with
`python3 scripts/shared_checks.py update <name> <version>`.
`tests/shared-checks.test.mjs` also fails when a pin falls below its
`FLOORS` entry (blog#87; shared_checks 1.16.7 since blog#198, nginx_rig
1.2.1 since blog#153). Raise the floor
in the PR that takes a release the repo must keep. blog pins no
`check_secrets`, `secret_rules`, `secrets`, `pre-commit`, `test_secrets`,
`runner_hygiene`, `compose_guard` or `pin_release` (only the starter, or a
repo that pins `test_secrets`, needs it), so the steps a shared_checks
release lists after `update` do not apply here (none of 1.14.0 to 1.16.7's do;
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
