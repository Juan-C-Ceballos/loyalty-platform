# Security policy

**English** · [Español](../../es/engineering/security.md)

Draft. To review before the first customer goes live.

## Customers (end users)
- **Passwordless sign-in** through the identity provider (D-17): one-time code by email or SMS (Q-08), or Google. 6 digits, valid 10 minutes, single use, max 5 attempts, then a new code is needed.
- **Rate limiting** on code requests per email/phone and per IP.
- **Sessions**: short-lived access token + refresh token in an `HttpOnly`, `Secure`, `SameSite` cookie. Sign out revokes the refresh token.
- **Data**: only email or phone, name (optional) and preferred language. Export and delete account from the app (GDPR); deletion anonymizes the customer without touching the ledger.

## Staff
- Email + password (min. 12 characters, checked against known leaked passwords) or Google, and **2FA mandatory for organization admins**.
- **Denied by default** (D-18): every endpoint requires an explicit permission; roles are sets of permissions configured per organization (Q-15). An organization always keeps at least one admin. A cashier only sees their location.
- Accounts are created by an admin; no public sign-up for staff.
- Lockout after repeated failed sign-ins; staff sessions expire after inactivity.

## Platform administrator
- Super admin role for the provider's backoffice, outside every organization (D-18).
- 2FA mandatory; every action in the audit log; access to an organization's data only for support.

## Identity provider (Q-14)

Standard OpenID Connect, so the backend does not depend on one vendor (D-17). Candidates (pricing and data residency to verify):

| Option | Type | Pros | Cons |
|---|---|---|---|
| Keycloak | Open source, self-hosted | No license cost, complete, Google sign-in, wide Spring support | Must be operated, updated and backed up |
| Zitadel | Open source, managed cloud or self-hosted | Passwordless, Google sign-in, multi-tenant by design | Smaller ecosystem |
| Auth0 / Okta | Managed | Very complete, well documented | Cost grows with monthly active users: expensive with many customers |
| Firebase Authentication | Managed | Low cost, Google sign-in, email links | Ties the product to Google Cloud |

Proposal: a managed service with EU data residency, to avoid operating the sign-in infrastructure; Keycloak if running it is acceptable.

## Platform
- Every request is scoped to the user's organization on the server; the client never chooses the `organization_id`.
- QR and redemption codes: random, unguessable, single-use, short expiry.
- Point operations are idempotent (D-21).
- A test per endpoint checks that roles without the permission receive `403` (D-18).
- Audit log of sensitive actions (points adjustments, role changes, reward validation): who, when, from where.
- HTTPS only; data at rest encrypted by the hosting provider; hosting in the EU/EEA.
- Secrets only in GitHub/hosting secrets; rotated if exposed.
- Dependencies scanned in CI (Dependabot, CodeQL); high/critical findings block the merge.

## Incidents
- A personal data breach is reported to the affected restaurant (the controller) without undue delay, so it can notify Datatilsynet within 72 hours (GDPR art. 33).
- Record each incident in `docs/en/notes/` with what happened, impact and fix.
