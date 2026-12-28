# Domain model

**English** · [Español](../../es/architecture/domain-model.md)

## Tenant hierarchy

```mermaid
flowchart TD
  O["Organization<br/>holds the license, plan/subscription"] --> B["Brand<br/>commercial brand of the organization"]
  B --> L["Location<br/>physical restaurant: points are earned and redeemed"]
  P["Program<br/>the points program and its rules"] -. "participating locations<br/>(may span brands; later, different owners)" .-> L
```

Keeping **Program** separate from **Organization** lets a group share points across all its brands and, later, build programs with locations from different owners.

## Entity map

How to read it: each arrow goes from the entity that stores the reference (the foreign key) to the entity it points to, as in the tables. `N : 1` means "many on the left belong to one on the right" (for example, many memberships belong to one program: `membership.program_id`); `N : N` needs a link table.

```mermaid
flowchart TD
  ADM["Platform admin<br/>Provider staff, outside organizations"]
  ORG["Organization<br/>Holds the license"]
  SUB["Subscription<br/>Plan and limits of the organization"]
  BRA["Brand<br/>Commercial brand"]
  LOC["Location<br/>Physical restaurant"]
  PRO["Program<br/>Points program and its rules"]
  REW["Reward<br/>Item obtained with points"]
  STA["Staff user<br/>Employee of the organization"]
  ROL["Role<br/>Admin, location manager or waiter"]
  CUS["Customer<br/>Person with a global account"]
  MEM["Membership (wallet)<br/>Customer points in one program"]
  PUR["Purchase<br/>Bill recorded at the till"]
  TOK["Purchase QR<br/>Single-use code of a purchase"]
  RED["Redemption<br/>Reward request with a code"]
  TRX["Points transaction<br/>Ledger entry: earn, redeem, expire, adjust"]

  ADM -. "manages" .-> ORG
  SUB -- "1 : 1" --> ORG
  BRA -- "N : 1" --> ORG
  LOC -- "N : 1" --> BRA
  PRO -- "N : 1" --> ORG
  PRO -- "N : N" --- LOC
  REW -- "N : 1" --> PRO
  STA -- "N : 1" --> ORG
  STA -- "N : N" --- ROL
  MEM -- "N : 1" --> CUS
  MEM -- "N : 1" --> PRO
  PUR -- "N : 1" --> LOC
  TOK -- "1 : 1" --> PUR
  RED -- "N : 1" --> MEM
  RED -- "N : 1" --> REW
  TRX -- "N : 1" --> MEM
  TRX -- "0..1 : 1 earn" --> PUR
  TRX -- "1 : 1 redeem" --> RED
```

## Entities

| Entity (table) | What it is | Notes |
|---|---|---|
| `organization` | Holds the license | Currency, default locale, enabled locales, theme settings |
| `subscription` + `plan` | The organization's plan | Limits and features per plan; custom adjustments by the platform administrator (Q-16, pending modeling) |
| `brand` | Commercial brand of the organization | Logo and colors can override the organization's |
| `location` | Physical restaurant | Belongs to a brand |
| `program` | The points program | Points per currency unit, expiry (D-22) |
| `program_location` | Locations participating in a program | |
| `customer` | The person, **global** account | Signs in with a one-time code by email or with Google (D-34); preferred locale; identification code, only to earn (D-45) |
| `membership` | Customer ↔ Program: the customer's **wallet** in that program | One person can have several wallets; points are used only in the program's locations (D-25); created when the customer joins, before earning (D-58) |
| `purchase` | Recorded by the location | Amount, receipt number, waiter, location |
| `purchase_token` | The code of a purchase, shown as QR and as text | Random, single-use; valid for the claim period of the program (D-44). One customer per purchase (D-43) |
| `points_transaction` | Ledger, **insert-only** | Type: earn, redeem, expire, adjust. Records the originating location |
| `reward` | Catalog per location or program | Type: item or discount (percentage, on the order or a product; D-52). Optional location (D-46). Point cost, optional stock per location (D-50), offer (point cost and dates, D-57), validity, category (food, merch); translatable name and description |
| `redemption` | A reward request | Code with expiry; validated by the waiter |
| `staff_user` | Staff of an organization | Invited or created by an admin; signs in through the identity provider (D-17) |
| `role` + `permission` | Fixed roles (admin, location manager, waiter), each with defined permissions; a user can have several (`staff_role`, per location where it applies) | Denied by default; at least one admin per organization (D-18, Q-15, pending modeling) |
| `platform_admin` | Provider staff (super admin) | Outside every organization; backoffice and platform reports (D-18) |
| `identity_link` | Link between an internal user and the identity provider's subject | Keeps the provider replaceable (D-29) |
| `idempotency_key` | Key, request fingerprint and stored response of write requests | Makes retries safe (D-21) |
| `settings` | Branding and extra rules | Logo, colors, program name (translatable), subdomain, extra rules (e.g. "double points on Tuesdays") |

## Key rules
- **Balance = sum of transactions**. There is no balance field that gets overwritten: this provides auditing and expiry at no extra cost (it can be cached later, but the ledger is the source of truth).
- **Origin of every point**: each transaction records the location where it was earned, even if unused at first. Needed for reports and, if a program ever mixes owners, for settlement (Q-06).
- **Wallets**: one membership per customer and program; the balance of a wallet is the sum of its transactions (D-25).
- **Idempotency**: crediting, redeeming and adjusting points can be retried safely (D-21).
- **Scale**: about 50 restaurants, in the order of 100,000 customers and a few million ledger entries per year; indexed ledger and cached balance per membership (D-27).
- **Multi-tenancy**: every business table has `organization_id` and every dashboard query filters by it. The customer is global, but their memberships and transactions belong to a program.
- **Translatable content**: text entered by tenants (reward names, program name) is stored per locale (Q-10).

## The QR code
A fixed QR code on the table does not work (anyone can scan it many times). Instead:
1. The waiter enters the amount → the backend creates a random `purchase_token`, single-use, valid for the claim period of the program (1 month by default, D-44).
2. The customer scans it, or enters it later on the website, signs in, joins the program if not a member yet (D-58) and confirms the purchase (D-54); in a single database transaction the backend marks the token as used and adds a ledger entry of type `earn` (the points credited). Scanning it again does nothing: the token is already used (D-21).
3. Redemption is the other way round: the customer shows their redemption code and the waiter validates it.

## High-level architecture

```mermaid
flowchart LR
  C["Customer PWA"] --> API["Backend API"]
  S["Staff dashboard"] --> API
  A["Platform backoffice"] --> API
  C -.-> IdP["Identity provider (OIDC)"]
  S -.-> IdP
  A -.-> IdP
  API --> DB[("PostgreSQL")]
  API --> M["Email service"]
```

- Frontend: one React app with two areas (customer and dashboard).
- Backend: REST API described with OpenAPI (Spring Boot, D-28; contract: `api.md`).
- Sign-in: external identity provider with OpenID Connect (D-17); authorization in the backend (D-18).
- Database: PostgreSQL 17 with versioned migrations; local in Docker, managed in staging/production (D-09).
