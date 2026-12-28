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
| Q-09 | Can a customer earn points on a purchase without being signed up yet (claim later)? | product | answered → D-44 |
| Q-10 | How is text written by each restaurant translated (reward names, club name)? Option A: one `jsonb` column per text with one value per language (proposed). Option B: a separate translations table. Details in `architecture/i18n.md` | tech | open |
| Q-11 | Who writes the end-customer terms: the provider (template) or each restaurant? | legal | open |
| Q-12 | Must unredeemed points appear as a debt in the restaurant's accounting (deferred revenue), and do they affect VAT in Norway? It defines which reports the platform must offer | legal | open |
| Q-13 | Legal entity of the provider: individual or company, and in which country? It signs the license agreement and the DPA | legal | open |
| Q-14 | Identity provider for sign-in (D-17): managed service with EU data residency or self-hosted? Candidates in `engineering/security.md` | tech | answered → D-29 (review before production) |
| Q-15 | Permissions of each staff role (D-18, D-35). The three roles are confirmed: admin, location manager and waiter; a person can have several. **Pending modeling**: what each role can do | product | open |
| Q-16 | Subscription model: plans, limits (locations, customers), features per plan and custom adjustments by the platform administrator. **Pending modeling** | product | open |
| Q-17 | Should organizations be able to send promotional emails to their customers? Requires marketing consent (GDPR) | product | answered → D-37 |
| Q-18 | Transactional email provider (sign-in codes, staff invitations, support), with EU data residency | tech | open |
| Q-19 | Are customer tiers needed (for example, silver and gold levels with more benefits)? | product | answered → D-37 |
| Q-20 | Volume of the pilot location: 100–115 diners per day in winter and 180–200 in summer; 5–10% expected to join. Estimate in `notes/2026-12-20-pilot-volume.md` | product | answered (2026-12-24) |
| Q-21 | Design system: tokens missing for large radii, elevation shadows and warm neutral backgrounds (found while building prototype v2, which uses multiples of `--radius` and borders instead) | tech | answered → D-30 |
| Q-22 | Default points expiry for new programs: after how many months, or never? Each program can change it (D-22) | product | answered → D-36 |
| Q-23 | Delivery model: one shared platform, or one installation per customer on infrastructure the customer pays for? Comparison, recommendation and affected decisions in `business/delivery-model.md`. **Blocks** Q-03, Q-07 and Q-16 | product | open |
| Q-24 | Maintenance contract: what it covers, how it is charged and what happens if the customer stops paying. Options in `business/delivery-model.md` | legal | open |
| Q-25 | Customer tiers (REQ-95): how many, how a customer moves up (points, visits or spending), over what period, whether a tier can be lost, and which benefits each one has | product | open |
| Q-26 | Integration with the pilot's current order system (REQ-90): the system is identified (`notes/2026-12-28-pilot-membership.md`); whether it has an API, whether it sends the products of each receipt, whether a code or link can be added to the receipt, and what its administrator allows. **On hold** until the product owner speaks with that administrator | product | open |
| Q-27 | Vipps at the pilot (REQ-97): to sign in, to pay, or to identify the customer and add the points when paying? | product | answered → D-39 |
| Q-28 | The product owner commented on the multiple wallets of prototype v2; the content of the comment must be recovered. Related to Q-23: with one installation per customer, wallets of different customers do not share an app | product | open |
| Q-29 | Waiter accounts (REQ-43): one shared account, or one per waiter linked to the number each already has in the order system? One per waiter is proposed: the audit log needs to know who did what (D-18) | product | answered → D-40 |
| Q-30 | Reports (REQ-22, REQ-44): how often and by which channel the admin receives them, and where the advertising spend for ROAS comes from | product | open |
| Q-31 | The pilot only needs Norwegian and English. Do Spanish and Italian stay as launch languages (D-03), or wait until a customer asks for them? | product | answered → D-41 |
| Q-32 | Limit of purchases an account can claim later (D-44): how many and in what period? 5 per month is suggested, configurable per program | product | open |
| Q-33 | Cashback (a percentage in money) instead of points, or each program chooses? It would change D-33, the redemption and the accounting (Q-12). `notes/2026-12-28-cashback-idea.md` | product | open |
| Q-34 | Second way to earn: the waiter scans or types a code of the customer, and the points are credited at once. Is it added next to the QR code of the purchase? | product | open |
| Q-35 | After scanning, does the customer confirm the purchase before receiving the points, and is a satisfaction survey shown afterwards? Is the survey part of the MVP? `notes/2026-12-28-customer-confirmation-and-survey.md` | product | open |
| Q-36 | Rewards per location with a shared wallet: who creates them, and is stock counted per location? `notes/2026-12-28-rewards-per-location.md` | product | open |
| Q-37 | Product categories with dates and benefits per product: which business goal guides the first version? The rules per product depend on Q-26. `notes/2026-12-28-goals-and-categories.md` | product | open |
| Q-38 | Can purchases of alcohol earn points or cashback in Norway, and can alcohol be a reward? Excluded until answered. `notes/2026-12-28-loyalty-programs-research.md` | legal | open |
| Q-39 | What happens when a purchase is voided and its points were already spent? | product | open |
| Q-40 | Other industries (gyms, appliances, car dealerships, real estate): a goal of the first version, or only a condition for the design? `notes/2026-12-28-goals-and-categories.md` | product | open |
