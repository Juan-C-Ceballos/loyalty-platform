# Pilot volume

**English** · [Español](../../es/notes/2026-12-20-pilot-volume.md)

Data point from the product owner: the pilot location makes about **300 pizzas per day**, plus many other dishes on the menu. Estimate built on it (assumptions marked; Q-20 confirms them):

| Step | Assumption | Result |
|---|---|---|
| Diners per day | About one pizza per diner (others order other dishes) | ≥ 300 |
| Purchases (tickets) per day | 2.5 diners per ticket | ~120 |
| Purchases per year, one location | 360 open days | ~43,000 |
| Purchases per year, 50 locations | — | ~2.2 million |
| Ledger entries per year | 30% of tickets by program members, plus redemptions and expiries | < 1 million |
| Members per location | Each diner visits ~4 times a year → ~27,000 distinct diners; 10–30% join | 2,700–8,100 |
| Members, 50 locations | — | ~135,000–405,000 |
| Peak load | 40% of tickets in a two-hour dinner peak, 50 locations | ~1,250 QR scans per hour (one every ~3 seconds) |

Conclusions:
- D-27 holds: a few million ledger entries per year is an upper bound with margin.
- The number of members can reach several hundred thousand: indexes and the cached balance per wallet are needed from the start.
- The peak load is small for a single backend instance and one PostgreSQL database; no special infrastructure is needed.
- Pending (Q-20): whether the 300 pizzas include takeaway and delivery (out of scope, REQ-93), the real number of tickets per day and the expected share of diners joining the program.

## Update 2026-12-24

The product owner gave real figures: **100–115 diners per day in winter and 180–200 in summer**. The 300 pizzas include delivery and takeaway, which are out of scope. Between **5% (moderate) and 10% (optimistic)** of the diners would join. These replace the table above:

| Step | Assumption | Result |
|---|---|---|
| Diners per day, yearly average | Half the year at each level | ~150 |
| Purchases per day | 2.5 diners per ticket | ~60 |
| Members, one location | ~4 visits a year → ~13,500 distinct diners; 5–10% join | ~700–1,300 |
| Members, 50 locations of this size | — | ~34,000–67,000 |

The first estimate was several times too high. The D-27 target still covers this volume with margin.
