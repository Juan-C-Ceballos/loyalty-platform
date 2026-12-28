# Collaborator roles

**English** · [Español](../../es/engineering/collaborator-roles.md)

Who works in the repository and what Claude lets each person do (D-60). Not to be confused with the staff roles of the product (D-35).

| Role | For | Can change | How Claude talks |
|---|---|---|---|
| `product` | People who define the product and do not write code | `docs/`, `design/` | Plain language, without git terms |
| `developer` | People who write code | Everything | Normal |

## First steps for the product role

1. Create a GitHub account and accept the invitation to the repository.
2. Install Git and the Claude desktop app. Python is optional: it runs the documentation checks.
3. Open Claude in the Code tab and ask: "Clone https://github.com/Juan-C-Ceballos/loyalty-platform and open it".
4. In the project folder, write `/set-role` and choose **ideas, documents and prototypes**.
5. Open a new session in the same folder. From there on, it is enough to say what is needed:
   - "I have an idea: a reward on the customer's birthday"
   - "Change the period to claim a purchase to two months"
   - "Make a prototype of the screen where the customer sees their rewards"
   - "Save what we did": Claude prepares a proposal and the owner reviews it

## How it works

| File | What it does | In git |
|---|---|---|
| `.claude/roles/product.md` | Instructions for Claude: language, limits, how to handle git | Yes |
| `.claude/roles/product.settings.json` | Template of the permissions that block code and risky git commands | Yes |
| `CLAUDE.local.md` | Says which role applies on this computer | No |
| `.claude/settings.local.json` | The active permissions on this computer | No |
| `.github/CODEOWNERS` | Paths whose changes ask the owner for a review | Yes |

## Limits

- The permissions guide Claude and prevent accidents, but **they are not a security barrier**: they live on each person's computer, and a program run by Claude or an editor can still change a file.
- They count from the folder where the session opens, so it must be the main folder of the project.
- The real barrier is on GitHub: nobody can change `develop` or `main` without a pull request. By agreement, only the owner merges them. The code owners rule, which would require the approval of the owner for code, is optional and off for now ([`github-setup.md`](github-setup.md)).

To change someone's role, the owner edits or deletes the two local files by hand.
