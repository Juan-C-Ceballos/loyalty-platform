# Requirements

**English** · [Español](../../es/discovery/requirements.md)

Status: `draft` (proposed, to review) · `agreed` (approved by the product owner) · `later` (not MVP).

## Customer

| ID | Requirement | Status |
|---|---|---|
| REQ-01 | Customers sign up and sign in with a one-time code (email or phone, Q-08) or with Google, without a password (D-17) | draft |
| REQ-02 | Customers earn points by scanning a single-use QR code generated for their purchase | draft |
| REQ-03 | Customers see their balance per program, the progress to the next reward and their transaction history | draft |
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
| REQ-43 | Invite or create staff users and assign their roles; an organization always keeps at least one admin (D-18) | draft |
| REQ-44 | Reports at organization and location level: points issued, redeemed and outstanding, active customers | draft |
| REQ-45 | Assign to each staff user one or more fixed roles (admin, location manager, cashier), per location where it applies (Q-15) | draft |
| REQ-46 | Assign locations to programs: the points of a program are used only in its locations (D-25) | draft |
| REQ-47 | Configure the theme: enable the dark theme and set the brand colors (D-24) | draft |

## Platform administrator

| ID | Requirement | Status |
|---|---|---|
| REQ-50 | Backoffice to manage organizations, subscriptions and custom plan adjustments (Q-16) | draft |
| REQ-51 | Platform-wide reports across organizations | draft |
| REQ-52 | Transactional emails: sign-in codes, staff invitations, support notifications (Q-18) | draft |
| REQ-53 | Public landing page that presents the product to restaurants | draft |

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
| REQ-67 | Light and dark themes; the dark theme is offered to customers when the organization enables it (D-24) | agreed |

## Out of MVP

| ID | Requirement | Status |
|---|---|---|
| REQ-90 | POS integration | later |
| REQ-91 | Settlement between locations of different owners | later |
| REQ-92 | Promotions ("double points on Tuesdays") | later |
| REQ-93 | Delivery / takeaway | later |
| REQ-94 | Promotional emails to customers (Q-17) | later |
| REQ-95 | Customer tiers (Q-19) | later |
| REQ-96 | Suggested machine translation of tenant texts into the other enabled languages | later |
