---
name: set-role
description: Identify who is working in this copy of the repository (product or developer) and configure Claude for that role. Use the first time someone opens the project, when no role is set, or when the person says they do not write code or do not know git.
---

# Set the role

The role is stored only on this computer, in two files that git ignores. Never write a name or an email in the repository.

1. If the role is not clear, ask one question in the person's language: "What will you work on?"
   - **Ideas, documents and prototypes** → `product`
   - **The code too** → `developer`
2. Check `CLAUDE.local.md` and `.claude/settings.local.json`. If they exist, keep what they contain and only add to it. If they already set the role `product` and the person asks for another, stop: the repository owner changes it by hand.
3. Write `CLAUDE.local.md` in the root of the repository, with this line: `@.claude/roles/product.md` or `@.claude/roles/developer.md`.
4. Only for `product`, and always **after** step 3: copy the content of `.claude/roles/product.settings.json` into `.claude/settings.local.json`. If that file exists, merge the lists. Then this session can no longer change either file.
5. Check with `git status` that neither file appears as a change.
6. Read the role file and follow it from now on. Ask the person to close this session and open a new one in the main folder of the project, so that everything loads.
7. For `product`, finish with three examples of what to ask, in plain words: tell an idea, change a rule of the program, create a prototype of a screen.
