---
name: new-decision
description: Record a closed decision (D-NN) or an open question (Q-NN) in both languages. Use when the user decides something, answers an open question, or raises a topic that is not decided yet.
---

# New decision or open question

## Open question (not decided yet)
1. Read `docs/en/discovery/open-questions.md` and take the next free `Q-NN`.
2. Add the row (question, owner `product` / `tech` / `legal`, status `open`) to `docs/en/discovery/open-questions.md` and `docs/es/discovery/open-questions.md`.

## Decision (closed)
1. Read `docs/en/decisions.md` and take the next free `D-NN`. Numbers are never reused.
2. Append `### D-NN · Title` with the date and a short text (what was decided and why) to `docs/en/decisions.md` and `docs/es/decisions.md`.
3. If it answers an open question, set that question's status to `answered → D-NN` in both languages.
4. If it replaces an earlier decision, add `Replaced by D-NN` to the old one instead of editing its content.
5. If the decision is a rule that every session must follow, add one line to `CLAUDE.md`.
6. Update any doc the decision affects, in both languages.

## Always
- Impersonal formal tone, short text.
- Run `python scripts/check-docs.py` and fix any problem it reports.
