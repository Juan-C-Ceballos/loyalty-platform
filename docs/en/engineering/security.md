# Security policy

**English** · [Español](../../es/engineering/security.md)

Draft. To review before the first customer goes live.

## Customers (end users)
- **Passwordless sign-in**: one-time code by email or SMS (Q-08). 6 digits, valid 10 minutes, single use, max 5 attempts, then a new code is needed.
- **Rate limiting** on code requests per email/phone and per IP.
- **Sessions**: short-lived access token + refresh token in an `HttpOnly`, `Secure`, `SameSite` cookie. Sign out revokes the refresh token.
- **Data**: only email or phone, name (optional) and preferred language. Export and delete account from the app (GDPR); deletion anonymizes the customer without touching the ledger.

## Staff
- Email + password (min. 12 characters, checked against known leaked passwords) and **2FA mandatory for organization admins**.
- Roles with least privilege: `org_admin`, `location_manager`, `cashier`. A cashier only sees their location.
- Accounts are created by an admin; no public sign-up for staff.
- Lockout after repeated failed sign-ins; staff sessions expire after inactivity.

## Platform
- Every request is scoped to the user's organization on the server; the client never chooses the `organization_id`.
- QR and redemption codes: random, unguessable, single-use, short expiry.
- Audit log of sensitive actions (points adjustments, role changes, reward validation): who, when, from where.
- HTTPS only; data at rest encrypted by the hosting provider; hosting in the EU/EEA.
- Secrets only in GitHub/hosting secrets; rotated if exposed.
- Dependencies scanned in CI (Dependabot, CodeQL); high/critical findings block the merge.

## Incidents
- A personal data breach is reported to the affected restaurant (the controller) without undue delay, so it can notify Datatilsynet within 72 hours (GDPR art. 33).
- Write each incident down in `docs/en/notes/` with what happened, impact and fix.
