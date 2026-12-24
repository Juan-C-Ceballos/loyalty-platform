# Delivery model

**English** · [Español](../../es/business/delivery-model.md)

**Proposal under review (Q-23).** The team is considering a template implemented for each customer, who pays for the infrastructure, instead of one shared platform.

## Options

| | A. Shared platform | B. One installation per customer, same code | C. Copy of the code per customer |
|---|---|---|---|
| Infrastructure | Paid by the provider | Paid by the customer | Paid by the customer |
| A fix or improvement | Released once | Released once, installed N times | Rewritten N times |
| Customer differences | Configuration | Configuration and optional modules (Vipps, order system) | Free changes in the code |
| Customer data | Separated by `organization_id` | Physically separate | Physically separate |
| Work per new customer | Low | Medium: install, monitor, update | High, and it grows every year |

**Recommendation: B, never C.** "Template" must mean the same product installed several times, not a copy that is edited: with copies, every customer becomes a different product to maintain. Specific needs are built as optional modules that are switched on per customer ([integrations](../architecture/integrations.md)).

Infrastructure for one restaurant is small (~700–1,300 members, `notes/2026-12-20-pilot-volume.md`). The cost that grows with B is the **time** spent installing, updating and monitoring each installation, so it has to be part of the price.

The pilot can start as its own installation under both A and B, so the final choice can wait until there is a second customer, as long as `organization_id` stays in the model.

## What changes with B

| Topic | Today | With B |
|---|---|---|
| Wallets (D-25, D-32) | One app with wallets of several organizations | Each customer has its own app; several wallets only if that customer has several programs |
| Backoffice and platform reports (REQ-50, REQ-51) | Manage every organization from one place | Not possible as designed; replaced by a register of installations, versions and contracts |
| Identity provider (D-29) | One Keycloak | One per installation, or one shared by the provider |
| Environments (D-19) | One production | One production per customer; automated installation and updates |
| Hosting (Q-03) | Account of the provider | Account of the customer, with access for the provider |
| Subscription (Q-16) | Plans with limits | Implementation fee plus maintenance contract |
| Data protection (`legal/README.md`) | The provider hosts the data as processor | The customer hosts it; the provider is still a processor when it accesses the data for support |

## Payment and maintenance (Q-24)
If the infrastructure belongs to the customer, the provider cannot stop the service by switching it off. What protects the provider is the contract:

- **Implementation fee** before going live, and **maintenance paid in advance** (monthly or yearly).
- Maintenance covers updates, security fixes, support and monitoring. Without payment, these stop after a notice and a grace period.
- The right to use the software is a license tied to the contract; the code remains the property of the provider (D-08).
- If the license can expire in the software, the contract states it, the customer is warned in advance, and data export stays available. A hidden shut-off is never included: it harms end customers who hold points and creates legal risk.
- The contract also defines the handover at the end: data export, what happens to outstanding points and removal of the provider's access.

A Norwegian lawyer must review these terms.
