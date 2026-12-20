# Vision

**English** · [Español](../../es/product/vision.md)

## What it is
A customer loyalty platform for restaurants, sold as a **license**. End customers earn points by dining in and redeem them at the restaurant for food, merchandise, etc.

## Who buys it
- A single restaurant.
- A franchise.
- A restaurant group with several brands, which can share one points club across all of them.

## Principles
- **License, not custom development**: everything that varies is configuration ([`configuration.md`](configuration.md)).
- **Multi-market**: Norway first (Norwegian/English, NOK, GDPR), more languages and currencies without code changes.
- **Dine-in only**, no POS integration in the MVP: the cashier enters the amount.
- **Web only**: installable PWA, no app stores.

## Main flows
1. **Earn**: cashier enters the amount → single-use QR code that expires in minutes → customer scans it → points credited.
2. **Redeem**: customer picks a reward → time-limited redemption code → cashier validates it → points and stock deducted.

What the system must do, item by item: [`../discovery/requirements.md`](../discovery/requirements.md).
