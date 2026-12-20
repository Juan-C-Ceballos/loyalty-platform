---
name: review-page
description: Build a self-contained HTML review page in Spanish for the product owner, with what changed since the last review, diagrams, questions to answer and requirements to approve. Use when the user wants to share progress or ask the product owner for decisions.
---

# Review page for the product owner

Output: `docs/reviews/YYYY-MM-DD.html` (Spanish only; the product owner reads Spanish). It is a generated snapshot of the docs, not a doc, so it has no English counterpart.

1. Find the previous review in `docs/reviews/` (if any) and its date. Collect what changed since then: `git log --since=<date> -- docs/en`, plus `docs/es/plan.md`.
2. Read from `docs/es/` only what the page needs:
   - `discovery/open-questions.md`: questions with owner `product` and status `open`.
   - `discovery/requirements.md`: requirements with status `draft`.
   - Mermaid diagrams relevant to the changes (copy them, do not redraw).
3. Write one HTML file with these sections, in this order:
   1. **Resumen**: three to five lines on where the project stands.
   2. **Cambios desde la última revisión**.
   3. **Preguntas para responder**: each `Q-NN` with context and, when useful, the options.
   4. **Requerimientos para aprobar**: each `REQ-NN` to mark as approved or with changes.
   5. **Diagramas**.
4. Rules for the file:
   - Styled with the `brand` skill (tokens of `docs/en/design/brand.md`).
   - Self-contained: inline CSS, Mermaid loaded from `https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs`, `<meta charset="utf-8">`, readable on a phone.
   - Impersonal formal tone, neutral Spanish.
   - No secrets, no prices or quotes, no personal data.
5. Open the file in the browser and check that every diagram renders.
6. Add a line to `docs/reviews/README.md` (date and one-line summary). When the product owner answers, record the answers with the `new-decision` steps.
