"""Check the bilingual documentation.

Verifies that:
- every file in docs/en/ has a counterpart with the same path in docs/es/, and vice versa;
- every doc has the language switch line on line 3;
- every relative Markdown link in the repository points to an existing file or folder.

Usage: python scripts/check-docs.py
Exit code 0 when everything is correct, 1 otherwise.
"""
import os
import re
import sys
import posixpath as pp

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {".git", "node_modules", "private"}
LINK = re.compile(r"\]\(([^)\s]+)\)")


def markdown_files():
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            if name.endswith(".md"):
                full = os.path.join(dirpath, name)
                yield pp.normpath(os.path.relpath(full, ROOT).replace(os.sep, "/"))


def main():
    os.chdir(ROOT)
    problems = []
    for path in sorted(markdown_files()):
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
        for target in LINK.findall(text):
            if re.match(r"^[a-z]+:|^#", target):
                continue
            resolved = pp.normpath(pp.join(pp.dirname(path), target.split("#")[0]))
            if not os.path.exists(resolved):
                problems.append(f"broken link: {path} -> {target}")
        for lang, other, switch in (("en", "es", "**English** · [Español]("), ("es", "en", "[English](")):
            prefix = f"docs/{lang}/"
            if path.startswith(prefix):
                counterpart = f"docs/{other}/" + path[len(prefix):]
                if not os.path.exists(counterpart):
                    problems.append(f"missing counterpart: {path} (expected {counterpart})")
                lines = text.splitlines()
                if len(lines) < 3 or not lines[2].startswith(switch):
                    problems.append(f"missing language switch on line 3: {path}")
    for problem in problems:
        print(problem)
    print(f"check-docs: {len(problems)} problem(s)")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
