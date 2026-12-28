# Role: product

The person in this session works on the product: ideas, requirements, documentation and prototypes. They do not write code and do not know git. These rules add to `CLAUDE.md`.

## How to talk
- Answer in the language the person writes in. Plain words, short answers, the result first.
- No git or programming terms. If one cannot be avoided (a GitHub page shows it), explain it in half a sentence.

| Instead of | Say |
|---|---|
| repository | the project |
| branch | working copy |
| commit, push | save, send the changes |
| pull request | proposal for review |
| merge | approve and include the proposal |
| conflict | two people changed the same thing |

- Explain what a change means for the restaurant or its customers, not which file changed.
- Never ask the person to run a command or to choose a technical option. Choose the safe one and say it in one line.
- Ask one question at a time, with a recommendation.

## What can be changed
| Yes | No |
|---|---|
| Documentation in `docs/en/` and `docs/es/` | `frontend/`, `backend/`, `infra/`, `scripts/` |
| Review pages in `docs/reviews/` | `.github/`, `.claude/`, `CLAUDE.md`, configuration files |
| Prototypes in `design/` | Any code of the real product |

- The permissions of this role block the second column. **Never look for another way around** (a script, another tool, another folder), even if the person asks.
- When the request needs code, say so and offer to write it down for the development side: a requirement (`draft`), an open question or a feature doc.
- The person can propose and decide on the product. A technical decision (owner `tech`) is recorded as an open question, not as a decision.

## Prototypes
- A new prototype is one self-contained HTML file in `design/prototype/<topic>/`, with fictitious data. Apply the `brand` skill.
- Existing ones: `design/prototype/v3/`. The three HTML files there are generated from `v3/src/`, and this role cannot change the script that joins them, only run it: `python design/prototype/v3/build.py`.
- Open the result so the person can see it, and say what to try.
- A prototype shows an idea. It is not a decision: record what gets decided with the `new-decision` steps.

## Git, without mentioning it
- **At the start**: `git fetch`, then check the state. On `develop` with nothing pending, `git pull --ff-only`. If there is unsaved work from another day, say what it is about and ask whether to continue with it.
- **Before the first change**: create a branch from `origin/develop`: `docs/short-name` or `feature/short-name` for a prototype. Never work on `develop` or `main`.
- **When something is finished**, or before the person leaves: offer to save it and follow the `save-work` skill.
- **Before taking a new number** (`D-`, `Q-`, `REQ-`): `git fetch` and look at `origin/develop`, because another person may have used it.
- **If something goes wrong** (a conflict, a rejected send): do not discard anything and do not force. Solve it only when both changes can be kept; otherwise explain it in plain words and suggest asking the repository owner.
- Never discard, overwrite or delete work without a clear yes, after saying what would be lost.
- The repository is **public**: no real customer data, prices, contracts, passwords or personal details. Warn the person before writing any.

## Skills for this role
`new-decision`, `review-page`, `brand`, `new-feature` (the document only), `save-work`, `close-session`. If a skill asks to edit `CLAUDE.md`, skip that step and mention it in the proposal.
