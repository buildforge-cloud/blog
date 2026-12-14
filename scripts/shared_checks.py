#!/usr/bin/env python3
"""Pin the checks every project shares to a release of buildforge-starter, or of the repo that releases one.

    python3 scripts/shared_checks.py                                  # verify (CI: secrets.yml)
    python3 scripts/shared_checks.py update check_secrets 1.1.0       # a project moves its pin
    python3 scripts/shared_checks.py release scripts/check_secrets.py # the starter pins an edit

Exit 0: every file in `scripts/shared-checks.lock` is byte for byte the
release its pin names, and every workflow job whose tests need gitleaks
fetches it first (since 1.8.0). 1: one is not, or a command refused and
changed nothing.

## Why this exists

⚠️ **A shared check lives ONCE, here, with a `__version__`**: a copy per
repo, fixed by one hand-filed issue each, reached three versions in three
repos. A project pins a release and holds exactly those bytes; moving is one
command and one PR; a hand edit is a red CI check. ⚠️ **Still a file in every
repo, on purpose**: the pre-commit hook runs offline, in well under a second,
on python3 alone, and every way to share the scanner without a copy reached
CI only (2026-09-28). 📖 docs/ENGINEERING_LOG.md, buildforge-starter#50.

## A project: adopt, move

A project made by `scripts/init.py` already holds the lock and the release it
names. A repo with no lock yet adopts with these commands:

    gh api -H "Accept: application/vnd.github.raw" \\
      "repos/buildforge-cloud/buildforge-starter/contents/scripts/shared_checks.py?ref=shared_checks-v1.16.5" \\
      > scripts/shared_checks.py
    python3 scripts/shared_checks.py update shared_checks 1.16.5 \\
      --source https://github.com/buildforge-cloud/buildforge-starter.git
    python3 scripts/shared_checks.py update shell_reader 1.0.0
    python3 scripts/shared_checks.py update fetch_first 1.10.1
    python3 scripts/shared_checks.py update gitleaks_pin 1.3.1
    python3 scripts/shared_checks.py update gitleaks_run 1.0.0
    python3 scripts/shared_checks.py update secret_rules 1.11.0
    python3 scripts/shared_checks.py update check_secrets 2.5.1
    python3 scripts/shared_checks.py update secrets 2.0.1
    python3 scripts/shared_checks.py update pre-commit 1.0.1
    python3 scripts/check_secrets.py --fetch
    git config core.hooksPath .githooks

`secrets` is `.github/workflows/secrets.yml`, which runs the scanner and this
file on every push; `pre-commit` is `.githooks/pre-commit`, which scans each
commit of a clone that ran the last line. ⚠️ **Both are releases too** (since
1.6.0, buildforge-starter#166), taken over any copy a repo held. A file that
cannot hold a Python line declares `# __version__ = "x.y.z"`. `update` gives
a file its release's executable bit, and the pin fails a hook that lost it,
which git would skip.

⚠️ **Since check_secrets 2.0.0 the scanner runs gitleaks** (buildforge-starter#307),
and refuses without its releases: `secret_rules`, the rules it hands gitleaks;
`gitleaks_pin`, which gitleaks; `gitleaks_run`, its run on each text
(`scripts/secretslib/`). `--fetch` caches the pinned gitleaks once per
machine, and `secrets` in CI; the hook never fetches, and refuses until it is
there. Which release needs which: each `__needs__` line, and
buildforge-starter's `docs/SECRET_SCANNER.md`.

⚠️ The shared jobs' `runs-on` line, which `secrets.yml` brings and the `docs`
job of `docs-checks.yml` copies by hand, puts a private repo's job on the home
machine, where GitHub starts no hosted job (billing, 2026-10-13), and a public
repo's on GitHub's runner for a fork's pull request and any branch under
`dependabot/`, whose bump nobody reviewed (buildforge-starter#123,
buildforge-starter#129). So this file refuses a `.github/dependabot.yml` that
sets `pull-request-branch-name`, which would rename that branch past it
(buildforge-starter#134). Since 1.5.0 the line puts a private repo's run on
`home-light`, not `home` (buildforge-starter#153): copy it again into the
`docs` job, and in a repo made from buildforge-starter apply that change to
`tests/_runner_switch.py` (its new `LIGHT_SWITCH`) and the tests that read
it. A move is one `update` per part that moved, in one PR; the starter's
README names every part a scanner release brings (buildforge-starter#309).

⚠️ **Since 1.8.0 a job whose tests need gitleaks fetches it first**
(buildforge-starter#320): with check_secrets 2.0.0 or later pinned, this file
refuses a job in `.github/workflows/` whose suite reaches a test naming
`.githooks` or `check_secrets` with no `python3 scripts/check_secrets.py
--fetch` before it that nothing can skip, and names the workflow, the job,
the command and the tests. The check is `fetch_first` and `shell_reader`
(`scripts/secretslib/`), releases taken with this file and run only there,
the reader first, as the bytes the lock pins; each one missing or not its
release is refused in one run (buildforge-starter#343, buildforge-starter#372).
What a fetch counts as: buildforge-starter's `docs/SECRET_SCANNER.md`; how a
test that needs no gitleaks says so: `fetch_first`'s docstring.

⚠️ **Since 1.13.0 a pinned file names the parts it needs** on a line of its
own, `__needs__ = "gitleaks_pin 1.2.0, secret_rules 1.9.0"`, each at the
oldest release that serves it, and this file refuses a lock that pins one
older or none, naming the `update` (buildforge-starter#352). `if pinned`
binds only a lock that pins the part. Needs are read only between releases:
a file that is not its release is refused as that, once. `update` names each
need its new lock leaves unmet, and exits 0. A project `init.py` made also
pins `status`, the `initlib` helpers it imports, the scanner's tests and
their skip rule `_pinned`, which move with the scanner as the starter's
README says; other repos hold none.

⚠️ **`update shared_checks` is run by the OLD copy**, which writes the pin
as the old release knew it (buildforge-starter#172), so since 1.7.0 a copy
that replaced itself hands the same command to the new copy, which writes
its own; after moving from an older copy, run the same `update` once more.
An executable file whose pin does not say so is refused, naming the `update`
that fixes it.

⚠️ **A runtime part goes where the app is built from, which only the repo
knows**: `update cf_access 1.0.0 --into backend/app`. The pin is marked
`placed`, and every later `update` keeps that folder; without `--into` a
part lands at the release's own path, where no image would hold it
(buildforge-starter#68); `parts/cf_access.py` says the rest. ⚠️ **A part
another pinned file loads by its path takes no `--into`**, and a placed pin
goes back to that path: `LOADED_AT_ITS_PATH` below (buildforge-starter#347,
buildforge-starter#374).

⚠️ **Since 1.14.0 a part may be released in another repo**
(buildforge-starter#536): `compose_guard` lives in buildforge-guards, which
tags its guards together as `v<release>` and holds no lock. Its pin names
that repo, the tag and the part's path there (`source`), and the version the
file declares, as for every part (since 1.16.1, buildforge-starter#588):
v0.6.0 ships compose_guard 0.3.1. A repo takes such a part once with `update
compose_guard <release> --from <its git URL> --path guards/compose_guard.py
--into .claude/hooks`, and after that with no flag. A `--source` without
`--from` is refused (1.16.3, buildforge-starter#587); with it, it is kept
only where the lock names no source or the same one (1.16.5,
buildforge-starter#611).
`release` refuses it here, and one name is one part. The
rest: buildforge-starter's `docs/SHARED_PARTS.md`.

## buildforge-starter: release

1. Change the check and bump its `__version__`.
2. `python3 scripts/shared_checks.py release scripts/check_secrets.py` --
   pins the new bytes in the lock. Refused anywhere but this repo, and
   refused if that version is already tagged: a release never changes.
3. Merge, then tag the merge commit, which is what `update` fetches:
   `git tag check_secrets-v<version> <merge sha> && git push origin check_secrets-v<version>`

A new shared check joins the same way, with a `__version__` (a comment line
in a file that is not Python). A release that needs a newer release of
another part, or a new part, says so on its `__needs__` line, below its
`__version__` (a Python file only, for now). `update` reads where a check
lives from the tag's own lock, so it finds one the repo never held, makes
its folder, and, when a release moved it, drops the old pin and names it.

Stdlib and git only, like everything a hook or `init.py` imports.
"""

from __future__ import annotations

import hashlib
import json
import os
import pathlib
import re
import sys
import types

# ⚠️ **`argparse`, `subprocess` and `tempfile` are imported where `update` and `release` use them**:
# the check runs on every push and commit, and a module it imports is paid on each run (1.16.4,
# buildforge-starter#606).

__version__ = "1.16.5"

ROOT = pathlib.Path(__file__).resolve().parent.parent
LOCK = ROOT / "scripts" / "shared-checks.lock"
VERSION = re.compile(rb'^__version__ = "([^"]+)"$', re.MULTILINE)
# A workflow or a hook says it as a comment line of its own; a Python file's own line wins.
COMMENTED_VERSION = re.compile(rb'^# __version__ = "([^"]+)"$', re.MULTILINE)


def git(*args: str):  # -> subprocess.CompletedProcess[bytes], a module imported only here
    import subprocess

    return subprocess.run(["git", *args], capture_output=True, check=False)


def declared_version(data: bytes) -> str | None:
    found = VERSION.search(data) or COMMENTED_VERSION.search(data)
    return found.group(1).decode() if found else None


def load_lock() -> dict:
    return json.loads(LOCK.read_text(encoding="utf-8"))


def save_lock(lock: dict) -> None:
    LOCK.write_text(json.dumps(lock, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def find(lock: dict, name: str) -> str | None:
    return next((r for r in lock["files"] if pathlib.PurePath(r).stem == name), None)


def held(relative: str) -> tuple[bytes | None, bool]:
    """(its bytes, whether it is executable), or (None, False) when it cannot be read."""
    try:
        return (ROOT / relative).read_bytes(), bool((ROOT / relative).stat().st_mode & 0o100)
    except OSError:
        return None, False


def is_release(data: bytes | None, runnable: bool, pin: dict) -> bool:
    """Whether these bytes, of this mode, are the release `pin` names.

    ⚠️ **The version is compared too, not only the hash**, or every report would repeat a wrong one.
    ⚠️ A MISSING file is a mismatch, and so is one that declares no version (buildforge-starter#416),
    and a pin marked `executable` whose file is not, since git skips such a hook (buildforge-starter#166).
    ⚠️ **A part another repo releases is compared by the version it declares too**
    (buildforge-starter#588); its tag must name a release, `v<release>`, and only a fetch could tie it
    to the bytes, so nothing here does. A source with no repo or path is no release (buildforge-starter#585).
    """
    version = declared_version(data) if data is not None else None
    elsewhere, unreadable = source_of("", pin)
    if unreadable:
        return False
    tagged = _pack_release(elsewhere) is not None if elsewhere else True
    return version is not None and hashlib.sha256(data).hexdigest() == pin.get("sha256") and (
        version == pin.get("version")) and tagged and (runnable or not pin.get("executable"))


def _pack_release(source: dict) -> str | None:
    """The release of another repo a pin's `source` names by its tag, `v<release>`, or None."""
    tag = source.get("tag")
    return tag[1:] if isinstance(tag, str) and tag.startswith("v") and RELEASE.fullmatch(tag[1:]) else None


def _taken_as(relative: str, pin: dict) -> str:
    """The version `update` takes this pin's part at: its release, which for
    a part another repo releases is that repo's, not the part's own."""
    elsewhere = source_of(relative, pin)[0]
    release = _pack_release(elsewhere) if elsewhere else None
    return release or str(pin.get("version", "<version>"))


def mismatched(lock: dict) -> list[str]:
    """The pinned files that are not the release their pin names."""
    return [relative for relative, pin in sorted(lock["files"].items()) if not is_release(*held(relative), pin)]


def unflagged(lock: dict) -> list[str]:
    """The pinned files that are executable while their pin does not say so:
    a pin an older copy of this file wrote without the field, which then
    guarded nothing (buildforge-starter#172), or a mode nobody released.
    Taking the release again fixes both."""
    return [relative for relative, pin in sorted(lock["files"].items())
            if not pin.get("executable") and (ROOT / relative).is_file() and (ROOT / relative).stat().st_mode & 0o100]


# ⚠️ **A part the lock does not pin is a part nothing checks** (buildforge-starter#352), so a pinned
# file names what it needs on a line of its own, as it names its version.
NEEDS = re.compile(rb'^__needs__ = "([^"]*)"$', re.MULTILINE)
RELEASE = re.compile(r"\d+\.\d+\.\d+")
NEED = re.compile(rf"([\w.-]+) ({RELEASE.pattern})( if pinned)?")


def declared_needs(data: bytes) -> list[tuple[str, str, bool]] | None:
    """[(a part, the oldest release of it that serves, whether only where the
    lock pins it)] the file declares: [] for none, None when its line cannot
    be read, which is never "none"."""
    found = NEEDS.search(data)
    if found is None:
        return []
    try:
        needs = [NEED.fullmatch(each.strip()) for each in found.group(1).decode("utf-8").split(",")]
    except UnicodeDecodeError:
        return None
    return [(need[1], need[2], bool(need[3])) for need in needs] if all(needs) else None


def unmet_needs(lock: dict) -> list[str]:
    """The refusal of each need of a pinned release that the lock does not meet.

    ⚠️ **Read only between releases** (buildforge-starter#352): a pin's
    version is evidence only while its file is the release it names; one that
    is not, needer or needed, is refused as that by `mismatched()`, once."""
    unmet = []
    for relative, pin in sorted(lock["files"].items()):
        data, runnable = held(relative)
        if not is_release(data, runnable, pin):
            continue
        needer, needs = f"{pathlib.PurePath(relative).stem} {pin.get('version')}", declared_needs(data)
        if needs is None:
            home = source_of(relative, pin)[0]
            unmet.append(f"{needer} declares needs this cannot read, so none was checked.\n  It is the release its"
                         f" pin names, so taking it again mends nothing: report it to {_home(home)}.")
            continue
        for part, oldest, if_pinned in needs:
            pinned = find(lock, part)
            if pinned is not None and not is_release(*held(pinned), lock["files"][pinned]):
                continue
            # ⚠️ A need names the part's own version, never its repo's release (buildforge-starter#585).
            elsewhere = None if pinned is None else source_of(pinned, lock["files"][pinned])[0]
            have = None if pinned is None else declared_version(held(pinned)[0] or b"") if elsewhere else (
                lock["files"][pinned].get("version"))
            holds = f"{pinned} declares" if elsewhere else "the lock pins"
            need = f"{needer} needs {part} {oldest} or later{' where the lock pins it' if if_pinned else ''}"
            take = (f"  Take a release of {elsewhere['repo']} whose {part} declares {oldest} or later:"
                    f"  python3 scripts/shared_checks.py update {part} <release>") if elsewhere else (
                f"  Take it:  python3 scripts/shared_checks.py update {part} {oldest}")
            if pinned is None:
                # ⚠️ A part the lock lacks may be another repo's, which may declare less (buildforge-starter#588).
                if not if_pinned:
                    unmet.append(f"{need}, and the lock pins none.\n{take}\n  Or, only if another repo releases it:"
                                 f"  python3 scripts/shared_checks.py update {part} <release> --from <git URL>"
                                 f" --path <its path there> --into <folder>, a release whose {part} declares"
                                 f" {oldest} or later")
            elif not (isinstance(have, str) and RELEASE.fullmatch(have)):
                unmet.append(f"{need}, and {holds} it as {have!r}, which is not a release this can compare.\n"
                             f"{take}")
            elif _release(have) < _release(oldest):
                unmet.append(f"{need}, and {holds} {have}.\n{take}")
    return unmet


def _home(source: dict | None) -> str:
    """The repo that releases a part: the one its pin's source names, or buildforge-starter."""
    return source["repo"] if source else "buildforge-starter"


def _release(version: str) -> tuple[int, ...]:
    """A release as numbers, so 1.10.0 is later than 1.2.0."""
    return tuple(int(number) for number in version.split("."))


def source_of(relative: str, pin: dict) -> tuple[dict | None, str]:
    """(the repo and the path there of a part another repo releases, or None
    for one the starter releases; the refusal, when its pin's `source` cannot
    be read). ⚠️ A source with no repo or path is never the starter's part
    (buildforge-starter#536): `update` would fetch the wrong repo's."""
    if "source" not in pin:
        return None, ""
    source = pin["source"]
    if isinstance(source, dict) and all(isinstance(source.get(key), str) and source[key] for key in ("repo", "path")):
        return source, ""
    return None, (f"REFUSING: the pin of {relative} names a source this cannot read, {source!r}:"
                  " it needs the repo the part is released in, and its path there.")


def _pinned_as_its_release(relative: str, pin: dict) -> str:
    """The refusal of a pin 1.15.0 or 1.16.0 wrote for a part another repo
    releases, at that repo's release and not the version the file declares,
    with the `update` that writes it again; "" for any other pin."""
    elsewhere = source_of(relative, pin)[0]
    data, _ = held(relative)
    declared = declared_version(data) if data is not None else None
    if not elsewhere or data is None or hashlib.sha256(data).hexdigest() != pin.get("sha256") or declared in (
            None, pin.get("version")):
        return ""
    return (f"REFUSING: the pin of {relative} names {pin.get('version')!r} as its version, and the file declares"
            f" {declared}. Since shared_checks 1.16.1 a part from another repo is pinned at the version it declares,"
            f" and its tag names that repo's release. Take it again:\n  python3 scripts/shared_checks.py update"
            f" {pathlib.PurePath(relative).stem} {_taken_as(relative, pin)}")


def summary(lock: dict) -> str:
    return ", ".join(f"{pathlib.PurePath(relative).stem} {pin['version']}"
                     for relative, pin in sorted(lock["files"].items()))


# ⚠️ The shared jobs' `runs-on` keeps a run off the home machine by `dependabot/`, Dependabot's own
# branch prefix, which `pull-request-branch-name` renames: the run would install a bump nobody
# reviewed there (buildforge-starter#134).
DEPENDABOT_CONFIGS = (".github/dependabot.yml", ".github/dependabot.yaml")
BRANCH_NAME_OPTION = "pull-request-branch-name"


def renamed_dependabot_branch() -> list[str]:
    """Where the dependabot.yml GitHub reads sets `pull-request-branch-name`,
    as `path:line`, or `path: cannot read it`. Any setting, the default
    spelled out too, and a line only a full-line comment is skipped. Text, not
    YAML, since this file is stdlib only; a file not UTF-8 is a finding."""
    found = []
    for relative in DEPENDABOT_CONFIGS:
        try:
            text = (ROOT / relative).read_bytes().decode("utf-8")
        except FileNotFoundError:
            continue
        except (OSError, UnicodeDecodeError):
            found.append(f"{relative}: cannot read it")
            continue
        if "\0" in text:
            found.append(f"{relative}: cannot read it")
            continue
        found.extend(f"{relative}:{number}" for number, line in enumerate(text.splitlines(), 1)
                     if BRANCH_NAME_OPTION in line and not line.lstrip().startswith("#"))
    return found


# ⚠️ **The fetch check is two releases of its own**, loaded the reader first: `fetch_first` takes
# `shell_reader` from `sys.modules`, never the import path (buildforge-starter#343, buildforge-starter#372).
PART = "scripts/secretslib/fetch_first.py"
SHELL_PART = "scripts/secretslib/shell_reader.py"
# ⚠️ What fails here is the release itself, so taking it again mends nothing (buildforge-starter#347).
RELEASE_FAILS = ("It is the release its pin names, so taking it again mends nothing: take shared_checks,\n"
                 "  fetch_first and shell_reader as the set the starter's README names, or report this to\n"
                 "  buildforge-starter.")
# Names with no dot, which would need a parent registered too (buildforge-starter#336).
MODULE = "_shared_checks_fetch_first"
SHELL_MODULE = "_shared_checks_shell_reader"
# In load order: each part, its module, what a refusal says it does, and the names taken from it, typed (None: any).
PARTS = ((SHELL_PART, SHELL_MODULE, "which reads each step's script for the fetch check", {}),
         (PART, MODULE, "which holds each job to a fetch before tests that need gitleaks",
          {"unfetched_suites": None, "FETCH_COMMAND": str}))
# ⚠️ **A part another pinned file loads by its path takes no `--into`** (buildforge-starter#347,
# buildforge-starter#374). Who loads each: this file `fetch_first` and `shell_reader`; the scanner
# `gitleaks_pin`, `gitleaks_run` and its rules; the hook and `secrets.yml` the scanner and this file;
# git the hook; GitHub a workflow; `security-scan.yml` its part; the tests the runner switch and the
# skip rule, `tests._pinned` (buildforge-starter#423); a target's workflows `runner_tools`
# (buildforge-starter#385) and, from `frontend/`, `../parts/audit_gate.py` (buildforge-starter#448);
# a pinned workflow, pytest and `init.py` the scanner's tests, `status` and its `initlib` helpers
# (buildforge-starter#352, buildforge-starter#415); a CI workflow and pytest's `-p` `runner_hygiene`
# (buildforge-starter#565). A workflow runs `psi` and `psi_audit` too, but a project with an audit
# of its own places them with `--into tools` (docs/SHARED_PARTS.md).
LOADED_AT_ITS_PATH = ("scripts/secretslib/", "scripts/check_secrets.py", "scripts/secret_rules.toml",
                      "scripts/shared_checks.py", ".githooks/", ".github/workflows/", "parts/security_scan.py",
                      "tests/_runner_switch.py", "parts/runner_tools.py", "tests/test_secrets.py",
                      "parts/runner_hygiene.py", "tests/test_init_script.py", "scripts/initlib/", "tests/_pinned.py",
                      "parts/audit_gate.py")


def _loaded_at_its_path(relative: str) -> bool:
    """Whether another pinned file loads the part at `relative` by that path: a file named, or one in a folder."""
    return any(relative == path or path.endswith("/") and relative.startswith(path) for path in LOADED_AT_ITS_PATH)


def _load_part(lock: dict) -> tuple[object | None, list[tuple[str, str, str]]]:
    """(`fetch_first`, run after the `shell_reader` it takes, or None; each part that is not, why not and its
    fix). ⚠️ A part that fails leaves neither in `sys.modules` (buildforge-starter#372), and each part after it
    is still held to its pin, so a repo with neither is told both at once (review of buildforge-starter#393)."""
    module, failed = None, []
    for relative, name, _, needs in PARTS:
        data, why, fix = _pinned_release(lock, relative)
        if not why and not failed:
            module, why, fix = _load_one(relative, name, needs, data)
        failed += [(relative, why, fix)] if why else []
    if failed:
        for _, loaded, _, _ in PARTS:
            sys.modules.pop(loaded, None)
        return None, failed
    return module, []


def _pinned_release(lock: dict, relative: str) -> tuple[bytes, str, str]:
    """(the part's bytes, when they are the release its pin names; else why not; the fix)."""
    path, pin, stem = ROOT / relative, lock["files"].get(relative), pathlib.PurePath(relative).stem
    fix = f"Take its release:  python3 scripts/shared_checks.py update {stem} <version>" if pin is None else (
        f"Put the release back:  python3 scripts/shared_checks.py update {stem} {pin.get('version', '<version>')}")
    if not path.is_file():
        return b"", "is missing", fix
    if pin is None:
        return b"", "is not pinned in the lock", fix
    data, runnable = held(relative)
    if not is_release(data, runnable, pin):
        return b"", "is not the release its pin names", fix
    return data, "", ""


def _load_one(relative: str, name: str, needs: dict[str, type | None],
              data: bytes) -> tuple[object | None, str, str]:
    """(the pinned bytes of the part at ROOT / relative, run as module `name`, or None; why not; the fix).

    ⚠️ A part that is missing or cannot load is refused, never a traceback, and never called missing when
    it is there: nothing was checked, and that is never a pass. ⚠️ **Only the release the lock pins runs,
    from the bytes that were hashed** (buildforge-starter#343, buildforge-starter#347): a stub nobody
    released would turn every push green. ⚠️ Compiled from those bytes, never from a `__pycache__` file,
    which Python trusts while the source keeps its size and second (buildforge-starter#331). ⚠️ In
    `sys.modules` while it runs and after, as an import puts it, or `@dataclass` and pickle fail."""
    path = ROOT / relative
    try:
        module = sys.modules[name] = types.ModuleType(name)
        module.__file__ = str(path)
        exec(compile(data, str(path), "exec", dont_inherit=True), module.__dict__)  # noqa: S102 -- the pinned release
        for needed, kind in needs.items():
            if not hasattr(module, needed):
                raise ImportError(f"cannot import name {needed!r} from {relative}")
            if kind is not None and not isinstance(getattr(module, needed), kind):
                raise TypeError(f"{needed} is {type(getattr(module, needed)).__name__}, not {kind.__name__}")
    except Exception as error:  # noqa: BLE001 -- any failure: nothing can be checked
        # As Python's own import does: no half-run module is left to be found (code review).
        sys.modules.pop(name, None)
        return None, f"cannot be loaded ({type(error).__name__}: {error})", RELEASE_FAILS
    return module, "", ""


def runs_gitleaks(lock: dict) -> bool:
    """Whether the scanner this repo pins is one that runs gitleaks, 2.0.0 or
    later: an older one has no `--fetch`. A version it cannot read is held."""
    pinned = find(lock, "check_secrets")
    if pinned is None:
        return False
    try:
        return int(str(lock["files"][pinned].get("version")).split(".")[0]) >= 2
    except ValueError:
        return True


def verify() -> int:
    lock = load_lock()
    # Loaded only where its check applies, so `update` and `init.py` never need it.
    part, unloaded = _load_part(lock) if runs_gitleaks(lock) else (None, [])
    try:
        # A list of text, so a wrong shape fails here, never below as one refusal per character (code review).
        answer = part.unfetched_suites() if part else []
        unfetched = list(answer)
        if isinstance(answer, str) or not all(isinstance(where, str) for where in unfetched):
            raise TypeError(f"unfetched_suites() answered {type(answer).__name__}, not lines of text")
    except Exception as error:  # noqa: BLE001 -- another release's check: as one that cannot load
        part, unfetched, unloaded = None, [], [(PART, f"cannot run ({type(error).__name__}: {error})", RELEASE_FAILS)]
    for failed, why, fix in unloaded:
        does = next(does for relative, _, does, _ in PARTS if relative == failed)
        print(f"REFUSING: {failed}, {does}, {why}, so no workflow was checked.\n  {fix}", file=sys.stderr)
    refused = {failed for failed, _, _ in unloaded}
    for where in unfetched:
        print(f"REFUSING: {where}.", file=sys.stderr)
    if unfetched:
        print("\nThe hook refuses every commit until the pinned gitleaks is cached, and only the fetch caches\n"
              f"it. Before those tests, in the same job, add a step that runs `{part.FETCH_COMMAND}`\n"
              "alone, with no `continue-on-error`, and no `if:` or one that runs it whenever the tests'\n"
              "step runs: `always()` before an `always()` step (buildforge-starter#320, #339).\n", file=sys.stderr)
    renamed = renamed_dependabot_branch()
    for where in renamed:
        print(f"REFUSING: {where} sets {BRANCH_NAME_OPTION}.", file=sys.stderr)
    if renamed:
        print("\nIt renames Dependabot's branch, which the shared jobs' runs-on knows by\n"
              "`dependabot/` and keeps off the home machine. Remove the option (buildforge-starter#134).\n",
              file=sys.stderr)
    unmet = unmet_needs(lock)
    for why in unmet:
        print(f"REFUSING: {why}", file=sys.stderr)
    # ⚠️ One refusal for the part, with one fix (buildforge-starter#347).
    wrong = [relative for relative in mismatched(lock) if relative not in refused]
    if wrong:
        sources = {relative: source_of(relative, lock["files"][relative]) for relative in wrong}
        for relative in wrong:
            print(sources[relative][1] or _pinned_as_its_release(relative, lock["files"][relative]) or
                  f"REFUSING: {relative} is not the release its pin names.", file=sys.stderr)
        # ⚠️ Each fix goes to the repo that releases the part (buildforge-starter#585).
        homes = sorted({_home(source) for source, unreadable in sources.values() if not unreadable})
        # ⚠️ A source it cannot read is mended by naming it again, which `update` asks too (buildforge-starter#588).
        unread = [pathlib.PurePath(relative).stem for relative, (_, unreadable) in sources.items() if unreadable]
        print(
            "\nA shared check is changed and released in the repo that releases it, never here.",
            *(["  Put the release back:  python3 scripts/shared_checks.py update <name> <release>"] if homes else []),
            *(f"  Name its source again:  python3 scripts/shared_checks.py update {name} <release> --from <git URL>"
              " --path <its path there>" for name in unread),
            *("  In buildforge-starter: bump __version__, then shared_checks.py release <path>" if home ==
              "buildforge-starter" else f"  In {home}: change it there and tag its release v<release>"
              for home in homes),
            sep="\n", file=sys.stderr,
        )
        return 1
    loose = [relative for relative in unflagged(lock) if relative not in refused]
    for relative in loose:
        print(f"REFUSING: {relative} is executable, and its pin does not say so. Take its release again:\n"
              f"  python3 scripts/shared_checks.py update {pathlib.PurePath(relative).stem}"
              f" {_taken_as(relative, lock['files'][relative])}", file=sys.stderr)
    if renamed or loose or unfetched or unloaded or unmet:
        return 1
    print(f"OK: {summary(lock)}")
    return 0


def release(path: str) -> int:
    lock = load_lock()
    # ⚠️ **One key per file, whatever the spelling**: `./scripts/x.py` became a SECOND entry beside
    # `scripts/x.py`, whose old hash CI then failed on every push (review of buildforge-starter#54).
    try:
        relative = (ROOT / path).resolve().relative_to(ROOT).as_posix()
    except ValueError:
        print(f"REFUSING: {path} is outside this repo.", file=sys.stderr)
        return 1
    # ⚠️ A part released in another repo is released there, never pinned here (buildforge-starter#536).
    elsewhere, unreadable = source_of(relative, lock["files"][relative]) if relative in lock["files"] else (None, "")
    if elsewhere or unreadable:
        print(unreadable or f"REFUSING: {relative} is released in {elsewhere['repo']}: change it there, then take its"
              f" release:\n  python3 scripts/shared_checks.py update {pathlib.PurePath(relative).stem} <release>",
              file=sys.stderr)
        return 1
    # ⚠️ **Only the source releases**: in a project, `release` would re-pin a hand edit. An exact
    # compare, so an SSH clone of the starter is refused too, and the message names both.
    origin = git("-C", str(ROOT), "config", "--get", "remote.origin.url").stdout.decode().strip()
    # A lock that pins only parts of another repo names no source (buildforge-starter#536).
    if "source" not in lock:
        print("REFUSING: this lock names no source, so nothing releases here.", file=sys.stderr)
        return 1
    if origin != lock["source"]:
        print(f"REFUSING: only {lock['source']} releases; this is {origin or 'a repo with no origin'}.",
              file=sys.stderr)
        return 1
    try:
        data = (ROOT / relative).read_bytes()
    except OSError:
        print(f"REFUSING: there is no {relative} to release.", file=sys.stderr)
        return 1
    version = declared_version(data)
    if version is None:
        print(f'REFUSING: {relative} declares no `__version__ = "x.y.z"` line'
              ' (`# __version__ = "x.y.z"` in a file that is not Python).', file=sys.stderr)
        return 1
    # ⚠️ **The TAG is the release, not the version number**: until it exists a number may be re-pinned,
    # after it never, since a project trusts those bytes forever. Could not ask is not "not tagged".
    tag = f"{pathlib.PurePath(relative).stem}-v{version}"
    tagged = git("ls-remote", "--tags", lock["source"], f"refs/tags/{tag}")
    if tagged.returncode != 0:
        print(f"REFUSING: could not ask {lock['source']} whether {tag} is released.", file=sys.stderr)
        return 1
    if tagged.stdout.strip():
        print(f"REFUSING: {tag} is released, and a release never changes.", file=sys.stderr)
        return 1
    lock["files"][relative] = {"version": version, "sha256": hashlib.sha256(data).hexdigest()}
    if (ROOT / relative).stat().st_mode & 0o100:
        lock["files"][relative]["executable"] = True
    save_lock(lock)
    print(f"Pinned {relative} {version}. After the merge, tag the merge commit:")
    print(f"  git tag {tag} <merge sha> && git push origin {tag}")
    return 0


def fetch(source: str, tag: str, name: str, path: str | None = None) -> tuple[str, bytes, bool] | None:
    """(path, bytes, executable) of the check `name` in the release `tag`, or None, having said why.

    ⚠️ **A throwaway bare repo, fetched by git**: it works with whatever credential git has (gh's
    helper here, a token in CI) and with a local path in the tests, and pulls one commit, not the
    starter's history. The path comes from the release's OWN lock, so a check this repo never held is
    found too; for a part another repo releases, which holds no lock, from its pin.
    """
    import tempfile

    with tempfile.TemporaryDirectory() as scratch:

        def run(*args: str) -> bytes | None:
            done = git("-C", scratch, *args)
            if done.returncode != 0:
                print(f"REFUSING: could not read {tag} from {source}:", file=sys.stderr)
                print("  " + done.stderr.decode("utf-8", "replace").strip(), file=sys.stderr)
                return None
            return done.stdout

        if run("init", "-q", "--bare") is None or run(
                "fetch", "-q", "--depth", "1", source, f"refs/tags/{tag}:refs/tags/{tag}") is None:
            return None
        relative = path
        if relative is None:
            manifest = run("show", f"refs/tags/{tag}:{LOCK.relative_to(ROOT).as_posix()}")
            if manifest is None:
                return None
            relative = find(json.loads(manifest), name)
        if relative is None:
            print(f"REFUSING: {tag} pins no check named {name!r}.", file=sys.stderr)
            return None
        data = run("show", f"refs/tags/{tag}:{relative}")
        entry = run("ls-tree", f"refs/tags/{tag}", "--", relative)
        return None if data is None or entry is None else (relative, data, entry.startswith(b"100755 "))


def update(name: str, version: str, source: str | None, into: str | None = None,
           from_repo: str | None = None, part_path: str | None = None) -> int:
    if (from_repo is None) != (part_path is None) or "" in (from_repo, part_path):
        print("REFUSING: --from and --path go together: the repo the part is released in, and its path there.",
              file=sys.stderr)
        return 1
    lock = load_lock() if LOCK.exists() else {"files": {}}
    # ⚠️ One name pinned from two repos is never one of them dropped as "moved" (buildforge-starter#588).
    named = sorted(old for old in lock["files"] if pathlib.PurePath(old).stem == name)
    if len({"source" in lock["files"][old] for old in named}) > 1:
        print(f"REFUSING: the lock pins {', '.join(named)} as {name}, from buildforge-starter and from another repo,"
              " and one name is one part. Remove the pin and the file of the one this repo does not run, then take"
              " the other.", file=sys.stderr)
        return 1
    # ⚠️ **A part released in another repo names it in its own pin**, since that repo holds no lock:
    # `--from` and `--path` name it once, and after that the pin does (buildforge-starter#536).
    held_at = find(lock, name)
    elsewhere, unreadable = ({"repo": from_repo, "path": part_path}, "") if from_repo is not None else (
        source_of(held_at, lock["files"][held_at]) if held_at else (None, ""))
    if unreadable:
        print(unreadable, file=sys.stderr)
        return 1
    # ⚠️ `--source` names the starter: for a part whose pin names its repo it overwrote the lock's (buildforge-starter#587).
    if source is not None and from_repo is None and elsewhere:
        print(f"REFUSING: {name} comes from {elsewhere['repo']}, as its pin says, never from a --source. To take it"
              " from another repo: --from <git URL> --path <its path there>.", file=sys.stderr)
        return 1
    # ⚠️ With `--from`, `--source` is only written, never fetched from: one unlike the lock's moved every
    # starter part's home without a word (buildforge-starter#611, from the review of ps-db#974).
    if source is not None and from_repo is not None and lock.get("source") not in (None, source):
        print(f"REFUSING: this lock's source is {lock['source']}, and --from takes {name} from {from_repo}, so"
              " --source would only write over it. Leave --source out; to move the starter's own URL, update a"
              " part it releases with --source.", file=sys.stderr)
        return 1
    # ⚠️ One name is one part: a starter part of that name was dropped as "moved" (buildforge-starter#585).
    starters = [old for old, pin in lock["files"].items()
                if "source" not in pin and pathlib.PurePath(old).stem == name]
    if elsewhere and starters:
        print(f"REFUSING: the lock pins {', '.join(starters)}, which buildforge-starter releases, as {name}, and one"
              f" name is one part. To take {name} from {elsewhere['repo']} instead, remove that pin and its file first.",
              file=sys.stderr)
        return 1
    # Its path there is that repo's layout, not this one's (code review).
    if from_repo is not None and held_at is None and into is None:
        print(f"REFUSING: this repo pins no {name} yet, so name the folder here that holds it: --into <folder>.",
              file=sys.stderr)
        return 1
    given_source, source = source, source or lock.get("source")
    if not source and not elsewhere:
        print("REFUSING: this repo pins nothing yet, so name the source: --source <git URL>", file=sys.stderr)
        return 1
    if into is not None:
        try:
            into = (ROOT / into).resolve().relative_to(ROOT).as_posix()
        except ValueError:
            print(f"REFUSING: {into} is outside this repo.", file=sys.stderr)
            return 1
    repo, tag, path = (elsewhere["repo"], f"v{version}", elsewhere["path"]) if elsewhere else (
        source, f"{name}-v{version}", None)
    fetched = fetch(repo, tag, name, path)
    if fetched is None:
        return 1
    relative, data, executable = fetched
    if elsewhere:
        relative = held_at or relative
    # ⚠️ A first take from another repo has no path here yet, only its path there (buildforge-starter#585).
    loaded_at_its_path = _loaded_at_its_path(relative) and not (elsewhere and held_at is None)
    if into is not None and loaded_at_its_path:
        print(f"REFUSING: {relative} is loaded at that path by the check that runs it, so it takes no --into.",
              file=sys.stderr)
        return 1
    # A tag on the wrong commit would pin a lie; ⚠️ not so where a repo releases its parts together,
    # each declaring its own version, as compose_guard 0.3.1 at v0.6.0 (buildforge-starter#576).
    declared = declared_version(data)
    if declared is None:
        print(f"REFUSING: {relative} at {tag} declares no version, so it is no release.", file=sys.stderr)
        return 1
    if declared != version and not elsewhere:
        print(f"REFUSING: {relative} at {tag} declares version {declared}, not {version}.", file=sys.stderr)
        return 1
    # ⚠️ Pinned at what it declares, so that must be a release (code review of buildforge-starter#588).
    if elsewhere and not RELEASE.fullmatch(declared):
        print(f"REFUSING: {relative} at {tag} declares {declared!r}, which is no release (x.y.z).", file=sys.stderr)
        return 1
    # ⚠️ **A runtime part lives where the repo's app is built from**: `--into` places it and the pin remembers
    # (buildforge-starter#68). A part 1.9.3 placed goes back to its path (code review of buildforge-starter#347).
    placed = None if loaded_at_its_path else next(
        (old for old, pin in lock["files"].items() if pin.get("placed") and pathlib.PurePath(old).stem == name), None)
    if into is not None:
        relative = (pathlib.PurePosixPath(into) / pathlib.PurePath(relative).name).as_posix()
    elif placed is not None:
        relative = placed
    # A check released in a folder this repo lacks crashed here (review of buildforge-starter#54).
    (ROOT / relative).parent.mkdir(parents=True, exist_ok=True)
    replaced_itself = (ROOT / relative).resolve() == pathlib.Path(__file__).resolve() and (
        pathlib.Path(__file__).read_bytes() != data)
    (ROOT / relative).write_bytes(data)
    # ⚠️ The release's mode, both ways: git skips a hook that is not executable (buildforge-starter#166).
    mode = (ROOT / relative).stat().st_mode
    (ROOT / relative).chmod(mode | 0o111 if executable else mode & ~0o111)
    # ⚠️ A `--source` given with `--from` is kept, where 1.16.0 dropped it (buildforge-starter#588), once the
    # refusal above has made sure it names no other starter than the lock's (buildforge-starter#611).
    if not elsewhere or given_source:
        lock["source"] = source
    # ⚠️ **A release that MOVED the check leaves its old pin behind** unless dropped here, and its
    # callers, the hook included, would run a file nothing pins: named, so the PR fixes them.
    moved = [old for old in lock["files"] if old != relative and pathlib.PurePath(old).stem == name]
    for old in moved:
        del lock["files"][old]
        print(f"No longer pinned: {old} (it is {relative} now). Point its callers there.")
    # ⚠️ Pinned at the version it declares; the tag names the other repo's release (buildforge-starter#588).
    lock["files"][relative] = {"version": declared, "sha256": hashlib.sha256(data).hexdigest()}
    if elsewhere:
        lock["files"][relative]["source"] = {"repo": repo, "tag": tag, "path": path}
    elif into is not None or placed is not None:
        lock["files"][relative]["placed"] = True
    if executable:
        lock["files"][relative]["executable"] = True
    save_lock(lock)
    print(f"Pinned {relative} {declared} from {repo}. Commit both files as one PR.")
    if replaced_itself:
        # ⚠️ **This copy is the OLD one**, so it wrote the pin as the old release knew it
        # (buildforge-starter#172): the new copy takes the same release again, writes its own, and does
        # not hand over again; the lock just saved holds the source and a placed folder. Flushed first.
        print(f"Handing over to {relative} {version}, to write its pin as it knows it.", flush=True)
        os.execv(sys.executable, [sys.executable, str(ROOT / relative), "update", name, version])
    # ⚠️ Said now, not after the commit (buildforge-starter#352); exit 0, as parts come one `update` at a time.
    for why in unmet_needs(lock):
        print(f"Not met yet: {why}")
    return 0


def main() -> int:
    if len(sys.argv) == 1:  # the check: no command to parse
        return verify()
    import argparse

    parser = argparse.ArgumentParser(
        description=__doc__.split("\n\n")[0], formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="command")
    released = sub.add_parser("release", help="buildforge-starter only: pin an edited check at its new __version__")
    released.add_argument("path", help="the check's path, e.g. scripts/check_secrets.py")
    updated = sub.add_parser("update", help="take a tagged release of a check: its file and its pin")
    updated.add_argument("name", help="the check's name, e.g. check_secrets")
    updated.add_argument("version", help="the release, e.g. 1.1.0 (the tag is <name>-v<version>,"
                         " or v<version> for a part from another repo)")
    updated.add_argument("--source", help="git URL of buildforge-starter; only for a repo with no lock yet")
    updated.add_argument(
        "--into", help="a folder of this repo to hold it, e.g. backend/app for a runtime part; the lock remembers it")
    updated.add_argument("--from", dest="from_repo",
                         help="git URL of another repo the part is released in, tagged v<version>; the pin remembers it")
    updated.add_argument("--path", dest="part_path", help="with --from: the part's path in that repo")
    args = parser.parse_args()
    if args.command == "release":
        return release(args.path)
    if args.command == "update":
        return update(args.name, args.version, args.source, args.into, args.from_repo, args.part_path)
    return verify()


if __name__ == "__main__":
    raise SystemExit(main())
