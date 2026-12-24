---
name: review-page
description: Build a self-contained HTML review page in Spanish for the product owner (a restaurant person, not technical), with how the product works, the functional questions to answer, the requirements to confirm in plain language and a glossary. Use when the user wants to share progress or ask the product owner for decisions.
---

# Review page for the product owner

The reader works in a restaurant and is **not technical**. The page talks about what the product does for customers and staff, never about how it is built.

Output: `docs/reviews/YYYY-MM-DD.html` (Spanish only). It is a generated snapshot of the docs, not a doc, so it has no English counterpart.

## Content rules
- **Functional only.** Leave out architecture, databases, entity diagrams, security mechanisms, APIs, CI, hosting, tokens and anything the product owner cannot decide.
- **Plain language.** No IDs on screen (`Q-NN`, `REQ-NN`, `D-NN` only in `data-` attributes and in the copied answers), no code, no English terms when a Spanish word exists ("canje", not "redemption"; "billetera", not "wallet").
- **Only open questions the product owner can answer**: owner `product`, status `open`, and not deferred by the team. Skip questions already answered.
- **Requirements grouped by who uses them** ("Lo que puede hacer el cliente", "Lo que hace la caja", "Lo que configura el restaurante"), rewritten in plain language. Leave out platform/backoffice requirements and purely technical ones.

## Sections, in this order
1. **En pocas palabras**: three sentences on what the product does.
2. **Cómo lo vive el cliente**: the customer journey as numbered steps with an icon and one sentence each, plus a button to the current prototype (`design/prototype/`).
3. **Cómo funciona en el local**: the staff side (till, redemptions) in the same step format.
4. **Qué hay de nuevo** (only from the second review on): what changed since the previous review, in plain language.
5. **Preguntas**: each one with a short context, selectable options when they exist, and a free comment field.
6. **¿Está bien así?**: the grouped requirements, each with "Sí", "Con cambios" and "Más adelante" plus an optional comment.
7. **Palabras que usamos**: glossary of the terms the page uses (from `docs/es/glossary.md`, explained in everyday words).
8. **Enviar respuestas**: a button that copies all answers (with their IDs) into a text ready to paste in a message.

## Steps
1. Find the previous review in `docs/reviews/` (if any) and its date; collect what changed since then (`git log --since=<date> -- docs/en`, `docs/es/plan.md`).
2. Read from `docs/es/` only what the page needs: `discovery/open-questions.md`, `discovery/requirements.md`, `design/inspiration.md` (journey), `glossary.md`.
3. Write the page:
   - Styled with the `brand` skill (tokens of `docs/en/design/brand.md`), light and dark theme.
   - Friendly and readable, like a short guide: generous spacing, large headings, few boxes, no tables.
   - Self-contained: inline CSS and script, `<meta charset="utf-8">`, readable on a phone first. No external resources unless a diagram is truly needed (then Mermaid from `https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs`).
   - Impersonal formal tone, neutral Spanish (D-11). No secrets, prices or personal data.
4. Open it in the browser at 375 px and 1280 px, in both themes; check the copy button.
5. Add a line to `docs/reviews/README.md`. When the answers arrive, record them with the `new-decision` steps.
