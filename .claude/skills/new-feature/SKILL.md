---
name: new-feature
description: Create a feature doc (FEAT-NN) in docs/en/features and docs/es/features from the template, and register it in both feature indexes. Use when the user wants to specify or start a new feature.
---

# New feature doc

1. Read `docs/en/features/README.md` and take the next free number (`FEAT-01` if the table is empty). Read `docs/en/features/_template.md`.
2. Ask the user only for what cannot be inferred: the feature name and which requirements (`REQ-NN` in `docs/en/discovery/requirements.md`) it covers.
3. Create `docs/en/features/FEAT-NN-short-name.md` from the template (status `draft`), filling in what the requirements, `docs/en/architecture/domain-model.md` and `docs/en/product/configuration.md` already say. Leave unknowns as open questions that point to `Q-NN` entries; add new questions to `discovery/open-questions.md` in both languages.
4. Create the Spanish counterpart `docs/es/features/FEAT-NN-short-name.md` with the same content in neutral Spanish, using the terms of `docs/en/glossary.md`.
5. Add a row to the table in `docs/en/features/README.md` and `docs/es/features/README.md`.
6. Diagrams only in Mermaid, impersonal formal tone, docs short.
7. Run `python scripts/check-docs.py` and fix any problem it reports.
8. Suggest the branch name `feature/FEAT-NN-short-name`.
