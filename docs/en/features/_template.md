# FEAT-NN · Name

**English** · [Español](../../es/features/_template.md)

- **Status**: draft
- **Requirements**: REQ-…
- **Roles**: customer / cashier / location manager / org admin

## Goal
One or two sentences: who needs it and why.

## Flow
```mermaid
sequenceDiagram
  actor Customer
  Customer->>App: …
```

## Business rules
- …

## Screens
Prototype reference and states: loading, empty, error, success.

## Data and API
- Tables / columns added or changed (with `organization_id`).
- Endpoints: `METHOD /path` → response, error codes.

## Configuration
Parameters that affect it (see `docs/en/product/configuration.md`).

## Translations
New i18n keys (namespace + key). Written in `en`, `nb`, `es`, `it`.

## Security and privacy
Who can do it, what personal data it touches, what goes to the audit log.

## Test cases
| # | Case | Level (unit / integration / e2e) |
|---|---|---|
| 1 | … | … |

## Open questions
Link to `Q-NN` in `docs/en/discovery/open-questions.md`.
