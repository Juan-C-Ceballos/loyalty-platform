---
name: save-work
description: Save the work of someone who does not know git and send it for review, without technical terms. Use with the product role when the person says "save", "guardar", "send it", "ya está" or finishes a change.
---

# Save the work and send it for review

Do every step without explaining git. Talk about "saving" and "the proposal".

1. Look at what changed (`git status`, `git diff`). Tell the person in two or three plain sentences what will be saved, and leave out anything that is not theirs or not finished.
2. Check:
   - Only `docs/` and `design/` changed. Anything else is not included; say so.
   - No real customer data, prices, contracts, passwords or personal details: the repository is public.
   - Every document changed in both `docs/en/` and `docs/es/`. Run `python scripts/check-docs.py`; if Python is missing, compare the two folders by hand and say that GitHub will check it.
3. If the current branch is `develop` or `main`, create a branch first (`docs/short-name`).
4. Commit with a Conventional Commit message in English, for example `docs(discovery): birthday reward idea`. No AI attribution.
5. Bring in what others did: `git fetch` and `git merge origin/develop`. If there is a conflict, keep both changes; if that is not possible, run `git merge --abort`, explain it in plain words and stop.
6. Ask before sending: once sent, the change is public. After a yes, `git push -u origin <branch>`. The first time, a browser window asks the person to sign in to GitHub; only they do that.
7. If the branch has no pull request, give the link `https://github.com/Juan-C-Ceballos/loyalty-platform/pull/new/<branch>` and, ready to paste, a title (Conventional Commit, base `develop`) and a short description. Say which green button to press. If it already has one, the send updated it.
8. Finish with what was saved, where to see it, and that the repository owner reviews and approves it. Never approve or merge it.
