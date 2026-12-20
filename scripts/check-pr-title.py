"""Check that a pull request title is a Conventional Commit.

The title becomes the squash commit on `develop`, and CHANGELOG.md is generated
from those commits (D-16), so a malformed title means a broken changelog.

Usage: python scripts/check-pr-title.py "<title>"   (or PR_TITLE in the environment)
Exit code 0 when the title is valid, 1 otherwise.
"""
import os
import re
import sys

TYPES = ("feat", "fix", "docs", "chore", "test", "refactor", "perf", "build", "ci", "release")
PATTERN = re.compile(
    r"^(?P<type>" + "|".join(TYPES) + r")"
    r"(\((?P<scope>[a-z0-9-]+)\))?"
    r"(?P<breaking>!)?"
    r": (?P<subject>\S.*)$"
)


def check(title):
    if not PATTERN.match(title):
        return (
            f"Invalid pull request title: {title!r}\n"
            "Expected: type(scope)!: subject, for example 'feat(frontend): purchase QR screen (FEAT-03)'.\n"
            f"Types: {', '.join(TYPES)}. Scope and '!' are optional. "
            "See docs/en/engineering/branching-and-prs.md."
        )
    if title.endswith("."):
        return f"Invalid pull request title: {title!r}\nThe subject must not end with a period."
    return None


def main():
    title = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("PR_TITLE", "")
    error = check(title.strip())
    if error:
        print(error)
        return 1
    print(f"Valid pull request title: {title.strip()!r}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
