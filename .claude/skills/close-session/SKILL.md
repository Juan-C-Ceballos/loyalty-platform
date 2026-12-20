---
name: close-session
description: Close a working session so the next one can resume without this conversation. Updates the plan (status, next steps, log) in both languages, runs the docs check and summarizes the git state. Use when the user says the session is over or asks to wrap up.
---

# Close session

1. Review what changed in this session: `git status`, `git diff`, `git log develop..HEAD`.
2. Update `docs/en/plan.md` and `docs/es/plan.md`:
   - **Current phase** and **Next steps**: tick what was finished, add what is pending, most important first. Each step must be understandable without this conversation (name the files, IDs and branch).
   - **Log**: one entry for today (`### YYYY-MM-DD`) with what was done, at most three bullets.
3. Record any decision taken in the session that is not yet in `docs/en/decisions.md` (use the `new-decision` steps).
4. Run `python scripts/check-docs.py` and fix any problem it reports.
5. Commit on the current branch (never on `develop` or `main`), Conventional Commit message, no AI attribution.
6. Report to the user in Spanish: branch, whether it is pushed, whether a PR is pending, and the next step.
