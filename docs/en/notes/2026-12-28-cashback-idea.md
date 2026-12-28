# Idea: cashback instead of points

**English** · [Español](../../es/notes/2026-12-28-cashback-idea.md)

> Decided afterwards: points stay (D-52); D-50.

Idea of the project owner, **to review**. Nothing here is decided.

- Always cashback, never points: the customer gets back a percentage of the purchase.
- The percentage can apply to one product (product X returns x%, another product returns nothing), to the whole store at a given moment, or differ between locations.
- Product promotions and stock management.
- Compatible with other industries (gyms, for example), not only restaurants.

## What it would affect

| Topic | Today | With cashback |
|---|---|---|
| Unit of the balance | Points, 1 per 10 currency units (D-33) | Money, in the organization's currency (D-04) |
| Redemption | Rewards with a cost in points (REQ-05, REQ-42) | To define: discount on the next purchase, rewards priced in money, or both |
| Percentage per location or for the whole store | One rate per program | Possible with only the amount of the receipt |
| Percentage per product | Not planned | Needs the products of each receipt: from the order system (Q-26, REQ-90), or entered by hand |
| Promotions | Out of the MVP (REQ-92) | Part of the core |
| Stock | Only for rewards (REQ-42) | To define: rewards only, or every product |
| Accounting and tax | Open (Q-12) | The same question, more pressing: the balance is an amount of money owed to the customer |
| Vocabulary | Waiter, dine-in only | Generic terms for other industries |

What stays the same: the insert-only ledger, one wallet per program (D-25), single-use codes and idempotency (D-21).

## To answer

1. Does cashback replace points, or does each program choose one of them?
2. How does the customer spend the balance?
3. If several percentages apply to the same product, does the most specific one win, the highest one, or are they added?
4. Is the percentage per product needed from the start, given that it depends on the order system?
5. Does stock management cover the sale of products? The order system usually covers it.
6. Are other industries a goal of the first version, or only a condition for the design?
