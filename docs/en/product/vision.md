# Vision

**English** · [Español](../../es/product/vision.md)

## What it is
A customer loyalty platform for restaurants, sold as a **license**. End customers earn points by dining in and redeem them at the restaurant for food, merchandise, etc.

## Who buys it
- A single restaurant.
- A franchise.
- A restaurant group with several brands, which can share one points program across all of them.

## Principles
- **License, not custom development**: everything that varies is configuration ([`configuration.md`](configuration.md)).
- **Multi-market**: Norway first (Norwegian/English, NOK, GDPR), more languages and currencies without code changes.
- **Dine-in only**, no POS integration in the MVP: the waiter enters the amount.
- **Web only**: installable PWA, no app stores.

## Main flows
1. **Earn**: waiter enters the amount → single-use code, shown as QR and text → customer scans it, or enters it later on the website (D-44) → points credited.
2. **Redeem**: customer picks a reward → time-limited redemption code → waiter validates it → points and stock deducted.

What the system must do, item by item: [`../discovery/requirements.md`](../discovery/requirements.md).
