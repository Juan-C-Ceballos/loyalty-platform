# Open questions

**English** · [Español](../../es/discovery/open-questions.md)

Status: `open` · `answered → D-NN`. Owner: who has to answer (`product` = product owner, `tech` = development team, `legal` = lawyer/accountant).

| ID | Question | Owner | Status |
|---|---|---|---|
| Q-01 | Product name? Must work in Norwegian and English. **Deferred** by the team | product | open |
| Q-02 | Backend technology: Spring Boot or NestJS? Comparison in `architecture/backend.md` | tech | answered → D-28 |
| Q-03 | Hosting? Must be in the EU/EEA | tech | open |
| Q-04 | Do points expire? After how long? | product | answered → D-22 |
| Q-05 | How many points per currency unit by default (for example, 1 point per 10 NOK)? It is the "exchange rate" between money spent and points | product | answered → D-33 |
| Q-06 | In a program shared by locations of different owners, who pays for a reward redeemed at another location? Not needed while a program belongs to one organization (D-25) | product | open |
| Q-07 | License pricing: per organization, per location, with a quota of customers? Options in `business/licensing-model.md`. **Deferred** by the team | product | open |
| Q-08 | Customer sign-in: email, phone or both? SMS costs money in Norway | product | answered → D-34 |
| Q-09 | Can a customer earn points on a purchase without being signed up yet (claim later)? | product | answered → D-23 |
| Q-10 | How is text written by each restaurant translated (reward names, club name)? Option A: one `jsonb` column per text with one value per language (proposed). Option B: a separate translations table. Details in `architecture/i18n.md` | tech | open |
| Q-11 | Who writes the end-customer terms: the provider (template) or each restaurant? | legal | open |
| Q-12 | Must unredeemed points appear as a debt in the restaurant's accounting (deferred revenue), and do they affect VAT in Norway? It defines which reports the platform must offer | legal | open |
| Q-13 | Legal entity of the provider: individual or company, and in which country? It signs the license agreement and the DPA | legal | open |
| Q-14 | Identity provider for sign-in (D-17): managed service with EU data residency or self-hosted? Candidates in `engineering/security.md` | tech | answered → D-29 (review before production) |
| Q-15 | Staff roles and permissions (D-18). Team proposal: three fixed roles with defined permissions (admin, location manager, cashier), each covering a separate area; the admin decides which roles each person has (one or several). Custom roles are not planned. **Pending modeling** with more domain knowledge | product | open |
| Q-16 | Subscription model: plans, limits (locations, customers), features per plan and custom adjustments by the platform administrator. **Pending modeling** | product | open |
| Q-17 | Should organizations be able to send promotional emails to their customers? Requires marketing consent (GDPR). Not yet discussed with the product owner | product | open |
| Q-18 | Transactional email provider (sign-in codes, staff invitations, support), with EU data residency | tech | open |
| Q-19 | Are customer tiers needed (for example, silver and gold levels with more benefits)? Proposed: not in the MVP (REQ-95) | product | open |
| Q-20 | Partial data: the pilot location makes about 300 pizzas per day plus other dishes (estimate in `notes/2026-12-20-pilot-volume.md`). Still needed: do those include takeaway and delivery, how many tickets per day, and what share of diners is expected to join the club? It validates the scale (D-27) and the license customer quota (Q-07) | product | open |
| Q-21 | Design system: tokens missing for large radii, elevation shadows and warm neutral backgrounds (found while building prototype v2, which uses multiples of `--radius` and borders instead) | tech | answered → D-30 |
| Q-22 | Default points expiry for new programs: after how many months, or never? Each program can change it (D-22) | product | open |
