# Prototype

**English** · [Español](../../es/design/prototype.md)

## Version 3 (current)

Three self-contained HTML files in `design/prototype/v3/`, reflecting decisions up to D-58. Each one opens in a browser and needs no server.

| File | For | What it covers |
|---|---|---|
| `customer.html` | Customer, phone | Sign-in, joining a program, wallets, scanning or entering a code, confirming the purchase, survey, rewards on offer, redemption code, activity, profile |
| `waiter.html` | Waiter, phone | Sale with a QR code or with the customer code, repeated ticket, validating items and discounts, transactions of the day |
| `panel.html` | Admin and location manager, computer | Indicators, points about to expire, rewards with offers and stock per location, reports, staff, creating programs and locations, program rules, survey questions, brand color |

- **Connected**: opened in the same browser, they share the sample data. A sale recorded by the waiter can be confirmed by the customer, and a change in the panel shows in the app.
- **Languages**: Spanish and English. Norwegian and Italian are missing.
- **Limits**: fictitious data, illustrative QR codes, simulated camera, drawings instead of photographs. What the manager can do is a proposal (Q-15). Promotional emails and the platform backoffice are not included.
- **Editing**: change the files in `v3/src/` and run `python design/prototype/v3/build.py`.

## Version 2 (historical)

`design/prototype/v2/index.html`: a self-contained, clickable HTML prototype that reflects decisions D-14 to D-32. Open it in a browser; it needs no server.

- **Views**: customer app in a phone frame (sign-in with code or Google, home with stacked wallets that rotate and switch the app theme, scan, points earned, rewards, redemption code, activity with a color per transaction type, profile) and two web panels with a collapsible sidebar: location and organization panel (till with keypad and customer-facing QR, redemption validation, staff with fixed roles, programs and locations, theme with contrast check, reports) and platform backoffice (organizations and plan adjustments).
- **Shows**: brand tokens only, the theme of a sample organization over the platform brand, light and dark themes, Spanish and English through an i18n dictionary, skeleton loading, motion that respects reduced motion, status messages with icon and text.
- **Limits**: fictitious data; the QR codes are illustrative and cannot be scanned.

## Version 1 (Claude Design mock, historical)

`loyalty-club-mock.html` is the original export, a single bundled HTML file (~1.5 MB). Open it in a browser to see the screens. It uses a fictitious example group, "Grupo Fuoco".

> The mock's interface text is in **Spanish** (it was generated before D-02). Use it for layout, flows and components only; the real text lives in the i18n files (`docs/en/architecture/i18n.md`). Regenerate it in English when the design is revised.

## Screens

| Screen | Area | What it shows |
|---|---|---|
| Customer · Home | Customer PWA | Balance, tier, scan button, rewards already within reach, latest transactions |
| Customer · Points credited | Customer PWA | Confirmation after scanning the receipt QR |
| Customer · Rewards | Customer PWA | By location, Food/Merch filter; unreachable rewards show how many points are missing |
| Customer · Redemption code | Customer PWA | QR and code to show the cashier, with expiry |
| Dashboard · Till | Location dashboard | Enter amount and receipt, generate a single-use QR, validate redemptions, today's transactions |
| Dashboard · Branding | Organization dashboard | Program name, logo, primary color with live preview, points rules, expiry, tiers, promotions |

## Unpacking

To read the code of each screen (for example, to extract text or design tokens):

```powershell
node design/prototype/tools/unpack.cjs <folder-with-the-html> <output>
```

Each screen is itself a bundle: run the script again on the extracted `.html`.
