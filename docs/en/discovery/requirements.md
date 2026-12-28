# Requirements

**English** · [Español](../../es/discovery/requirements.md)

Status: `draft` (proposed, to review) · `agreed` (approved by the product owner) · `later` (not MVP).

## Customer

| ID | Requirement | Status |
|---|---|---|
| REQ-01 | Customers sign up and sign in with a one-time code sent by email or with Google, without a password (D-17, D-34) | agreed |
| REQ-02 | Customers earn points by scanning a single-use QR code generated for their purchase | agreed |
| REQ-03 | Customers see their balance per program, the progress to the next reward and their transaction history | agreed |
| REQ-04 | Customers browse rewards by location and category | agreed |
| REQ-05 | Customers request a reward and get a time-limited redemption code | agreed |
| REQ-06 | Customers choose the app language among those enabled by the organization (the pilot enables Norwegian and English) | agreed |
| REQ-07 | Customers can export and delete their data | agreed |
| REQ-08 | Customers claim a purchase later by entering its code, within the period set by the program (D-44) | draft |
| REQ-09 | Customers can answer a short satisfaction survey after each purchase that earns points, if the organization switches it on; configurable questions and frequency (D-48) | draft |
| REQ-11 | Customers review the purchase (location, amount, points, account) and confirm it before receiving the points, or reject it (D-54) | draft |
| REQ-12 | Customers join a program in the app, accepting its terms once, before earning points in it (D-58) | draft |

## Staff

| ID | Requirement | Status |
|---|---|---|
| REQ-20 | The waiter gets a purchase QR code from a phone. The product owner asks for the amount to come from the order system when the table is closed (Q-26); without that integration, the waiter enters amount and receipt number | draft |
| REQ-21 | The waiter validates redemption codes | agreed |
| REQ-22 | The waiter sees today's transactions for their location, and the admin receives frequent reports (Q-30) | draft |
| REQ-23 | The waiter credits points by scanning or typing the code of the customer (D-45) | draft |
| REQ-24 | When validating a discount reward, the waiter sees the percentage and what it applies to, and applies it by hand in the order system (D-52) | draft |

## Organization admin

| ID | Requirement | Status |
|---|---|---|
| REQ-40 | Manage brands and locations, including creating them; admin only (D-59), with assistance from the provider during the initial setup | draft |
| REQ-41 | Create programs and configure them; admin only (D-59), with assistance from the provider during the initial setup: see [`../product/configuration.md`](../product/configuration.md) | draft |
| REQ-42 | Manage rewards (cost in points, stock, validity, translations) | agreed |
| REQ-43 | Invite or create staff users and assign their roles; an organization always keeps at least one admin (D-18). Each waiter has their own account, which can store their number in the order system (D-40) | draft |
| REQ-44 | Reports at organization and location level: points issued, redeemed, outstanding and about to expire (next 30, 60 and 90 days), active customers, cost of the rewards, new frequent customers, average time to redemption and ROAS (Q-30) | draft |
| REQ-45 | Assign to each staff user one or more fixed roles (admin, location manager, waiter), per location where it applies (D-35, Q-15) | draft |
| REQ-46 | Assign locations to programs: the points of a program are used only in its locations (D-25) | agreed |
| REQ-47 | Configure the theme: enable the dark theme and set the brand colors (D-24) | agreed |
| REQ-48 | The admin and the location manager create rewards of one location, with optional stock per location; reports show points earned at one location and spent at another (D-46) | draft |
| REQ-49 | Put a reward on offer between two dates: fewer points and first in the list, for one product or a category (D-57) | draft |
| REQ-54 | The location manager sees a report of the accounts with many purchases claimed later (D-55) | draft |
| REQ-94 | Send promotional emails to customers who gave marketing consent, with unsubscribe in every email (D-37) | agreed |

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
| REQ-60 | The app is responsive: mobile first for customers and waiters, tablet and desktop for managers and admins (D-15, D-38) | agreed |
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
| REQ-90 | Integration with the order system or POS; for the pilot, see Q-26 | later |
| REQ-91 | Settlement between locations of different owners | later |
| REQ-92 | Promotions ("double points on Tuesdays") | later |
| REQ-93 | Delivery / takeaway | later |
| REQ-10 | Customers receive a benefit for returning within a period; second version (D-47, Q-42) | later |
| REQ-95 | Customers have a tier with its own benefits; second version (D-47, Q-25) | later |
| REQ-96 | Suggested machine translation of tenant texts into the other enabled languages | later |
| REQ-97 | Add the points when the customer pays with Vipps (D-39); depends on REQ-90 | later |
