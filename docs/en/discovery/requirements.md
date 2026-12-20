# Requirements

**English** · [Español](../../es/discovery/requirements.md)

Status: `draft` (proposed, to review) · `agreed` (approved by the product owner) · `later` (not MVP).

## Customer

| ID | Requirement | Status |
|---|---|---|
| REQ-01 | Customers sign up and sign in with email or phone and a one-time code, without a password | draft |
| REQ-02 | Customers earn points by scanning a single-use QR code generated for their purchase | draft |
| REQ-03 | Customers see their balance, tier and transaction history | draft |
| REQ-04 | Customers browse rewards by location and category | draft |
| REQ-05 | Customers request a reward and get a time-limited redemption code | draft |
| REQ-06 | Customers choose the app language among those enabled by the organization | draft |
| REQ-07 | Customers can export and delete their data | draft |

## Staff

| ID | Requirement | Status |
|---|---|---|
| REQ-20 | The cashier enters amount and receipt number and gets a purchase QR code | draft |
| REQ-21 | The cashier validates redemption codes | draft |
| REQ-22 | The cashier sees today's transactions for their location | draft |

## Organization admin

| ID | Requirement | Status |
|---|---|---|
| REQ-40 | Manage brands and locations | draft |
| REQ-41 | Configure the program: see [`../product/configuration.md`](../product/configuration.md) | draft |
| REQ-42 | Manage rewards (cost in points, stock, validity, translations) | draft |
| REQ-43 | Manage staff users and roles | draft |
| REQ-44 | Basic report: points issued, redeemed, active customers | draft |

## Interface quality

| ID | Requirement | Status |
|---|---|---|
| REQ-60 | The app is responsive: mobile first for customers, tablet and desktop for staff (D-15) | agreed |
| REQ-61 | No hard-coded colors, sizes or durations: only design tokens (D-14) | agreed |
| REQ-62 | No hard-coded user-facing text: only i18n keys in `en`, `nb`, `es`, `it` (D-03) | agreed |
| REQ-63 | Smooth transitions that respect `prefers-reduced-motion` (D-15) | agreed |
| REQ-64 | Skeleton loading without layout shift, plus empty and error states (D-15) | agreed |
| REQ-65 | Accessibility WCAG 2.2 AA (D-14) | agreed |
| REQ-66 | Calm, warm, appetizing visual style that encourages return visits (`design/inspiration.md`) | agreed |

## Out of MVP

| ID | Requirement | Status |
|---|---|---|
| REQ-90 | POS integration | later |
| REQ-91 | Settlement between locations of different owners | later |
| REQ-92 | Promotions ("double points on Tuesdays") | later |
| REQ-93 | Delivery / takeaway | later |
